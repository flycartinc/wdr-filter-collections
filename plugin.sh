#!/bin/bash
# Release zip of the Collections add-on: composer --no-dev, the React app (collection-admin-ui → assets/admin/{js,css}/dist),
# the .pot, then ../compressed_pack/wdr-filter-collections.zip (tests/e2e/scripts/install-addons.sh installs that zip).
# Run inside the plugin folder. Leaves vendor/ without dev packages: `composer install` again before `composer test`.
set -e
echo "Collections add-on"
current_dir="$PWD"
plugin_name="wdr-filter-collections"
pack_folder="$current_dir/../compressed_pack"
plugin_folder="$pack_folder/$plugin_name"

echo "Composer:"
composer install --no-dev -q

echo "React app:"
cd "$current_dir/collection-admin-ui"
source ~/.nvm/nvm.sh
nvm use 20 > /dev/null
npm i -q --no-audit --no-fund
npm run build -q
cd "$current_dir"

echo "POT:"
wp i18n make-pot . "i18n/languages/$plugin_name.pot" --slug="$plugin_name" --domain="$plugin_name" \
  --include="$plugin_name.php,App" --headers='{"Last-Translator":"Flycart <support@flycart.org>","Language-Team":"Flycart <support@flycart.org>"}'

echo "Copy:"
rm -rf "$pack_folder"
mkdir -p "$plugin_folder"
# composer.json beside vendor/ (Plugin Check: missing_composer_json_file)
for item in App assets i18n vendor composer.json readme.txt "$plugin_name.php"; do
  cp -r "$current_dir/$item" "$plugin_folder/$item"
done
# source maps and the update checker's own dev files stay out of the zip
find "$plugin_folder/assets" -name "*.map" -delete
for item in bin yahnis-elsts/plugin-update-checker/.editorconfig yahnis-elsts/plugin-update-checker/.gitignore yahnis-elsts/plugin-update-checker/composer.json; do
  rm -rf "$plugin_folder/vendor/$item"
done

echo "Zip:"
cd "$pack_folder"
zip -r -q "$plugin_name.zip" "$plugin_name" -x "*/.DS_Store" "__MACOSX/*"
echo "End: $pack_folder/$plugin_name.zip"
