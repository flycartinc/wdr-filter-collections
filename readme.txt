=== Discount Rules: Collections ===
Contributors: flycart
Tags: discount rules, collections, woocommerce discounts, buy x get y, product groups
Requires at least: 6.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 2.0.0
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Reusable product collections for Discount Rules: a Collections filter and Buy X Get Y - Collections.

== Description ==

An add-on for Discount Rules for WooCommerce. A collection is a named group of products — by products, categories, attributes,
tags, SKU, on-sale status or brand — matched with **Match All** or **Match Any**, each filter with its own In List / Not In List.
Define it once and use it in as many rules as you like:

* **The Collections filter** — a rule discounts the products of the collections you pick (In List), or leaves them out
  (Not In List, together with another filter such as All products).
* **Buy X Get Y - Collections** — each range picks collections; the discount goes to the cheapest or the highest priced items of
  them in the cart.

Edit a collection and every rule that uses it follows at once. A collection a rule uses cannot be deleted, and saving one asks
first, listing those rules.

Requirements: WooCommerce 9.0 or later and Discount Rules 3.0 or later. The Collections filter and Buy X Get Y - Collections
need Discount Rules Pro.

== Installation ==

1. Install and activate WooCommerce and Discount Rules (3.0 or later).
2. Upload the add-on in **Plugins → Add New → Upload Plugin** and activate it.
3. Open **Discount Rules → Add-ons → Collections** and add your collections.
4. In a rule, use the **Collections** filter, or the Get Y type **Buy X Get Y - Collections**.

== Frequently Asked Questions ==

= My rules in Discount Rules v2 used collections. What happens when I switch to v3? =

Collections are not migrated. Discount Rules' migration leaves out the v2 rules that use them and lists them on the Rules screen,
so you can create them again with this add-on. Your v2 rules and collections stay untouched: switching back to v2 keeps them.

= I had the v2 Collections add-on active. =

It does not run on Discount Rules v3: the switch to v3 deactivates it and tells you so. This add-on replaces it.

= Does it work without Discount Rules Pro? =

The add-on installs, but the Collections screens, the filter and Buy X Get Y - Collections need Discount Rules Pro.

== Changelog ==

= 2.0.0 =
* Rebuilt for Discount Rules v3: new Collections screens (list with search, sort and bulk delete; the collection editor with
  Discount Rules' own filters).
* The Collections filter and Buy X Get Y - Collections for Discount Rules v3 Pro.
* Rules read a collection live: an edit reaches every rule at once.
* A collection in use cannot be deleted; saving one lists the rules it changes.
* Requires WordPress 6.0, PHP 7.4, WooCommerce 9.0 and Discount Rules 3.0.

= 1.2.2 =
* The add-on for Discount Rules v2.
