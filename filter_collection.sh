#!/bin/bash
echo "Filter collections"
current_dir="$PWD"
react_folder_path=$current_dir"/collection-admin-ui"
react_css_dist_path=$current_dir"/assets/admin/css/dist"
react_js_dist_path=$current_dir"/assets/admin/js/dist"
react_node_module_path=$current_dir"/collection-admin-ui/node_modules"

pro_plugin_name="wdr-filter-collections"
pack_pro_folder=$current_dir"/../compressed_pack"
plugin_pro_compress_folder=$pack_pro_folder"/"$pro_plugin_name
composer_run() {
  # shellcheck disable=SC2164
  cd "$current_dir"
  composer install --no-dev
  composer update --no-dev
  cd ..
  echo "Compress Done"
  echo "NPM Install"
  rm -r "$react_node_module_path"
  rm -r "$react_css_dist_path"
  rm -r "$react_js_dist_path"
  # shellcheck disable=SC2164
  cd "$react_folder_path"
  source ~/.nvm/nvm.sh
  nvm use 20
  npm i -q
  npm run build -q
  echo "NPM Done"
  # shellcheck disable=SC2164
  cd "$current_dir"
}
update_ini_file() {
  cd $current_dir
  wp i18n make-pot . "i18n/languages/$pro_plugin_name.pot" --slug="wdr-filter-collections" --domain="wdr-filter-collections" --include=$pro_plugin_name".php",/App/ --headers='{"Last-Translator":"Flycart <support@flycart.org>","Language-Team":"Flycart <support@flycart.org>"}'
  cd $current_dir
  echo "Update ini done"
}
copy_pro_folder() {
  if [ -d "$pack_pro_folder" ]; then
    rm -r "$pack_pro_folder"
  fi
  mkdir "$pack_pro_folder"
  mkdir "$plugin_pro_compress_folder"
  move_dir=("App" "assets" "i18n" "vendor" "readme.txt" $pro_plugin_name".php")
  # shellcheck disable=SC2068
  for dir in ${move_dir[@]}; do
    cp -r "$current_dir/$dir" "$plugin_pro_compress_folder/$dir"
  done
}

remove_pro_folder() {
  # vendor unwanted file
  remove_pro_vendor_path=$plugin_pro_compress_folder"/vendor"
  vendor_remove_dir=("bin" "vlucas/valitron/composer.json" "vlucas/valitron/.github" "yahnis-elsts/plugin-update-checker/.editorconfig" "yahnis-elsts/plugin-update-checker/.gitignore" "yahnis-elsts/plugin-update-checker/composer.json")
  for dir in ${vendor_remove_dir[@]}; do
    rm -r $remove_pro_vendor_path"/"$dir
  done
}
zip_pro_folder() {
  cd "$pack_pro_folder"
  rm "$pro_plugin_name".zip
  zip -r "$pro_plugin_name".zip $pro_plugin_name -q
  zip -d "$pro_plugin_name".zip __MACOSX/\*
  zip -d "$pro_plugin_name".zip \*/.DS_Store
}
echo "Composer Run:"
composer_run
echo "Update ini"
update_ini_file
echo "Copy Folder:"
copy_pro_folder
echo "Remove unwanted folder"
remove_pro_folder
echo "Zip Folder:"
zip_pro_folder
echo "End"