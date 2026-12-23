# Demoblaze (Product Store) - Product Requirements Document

|                    |                                                            |
| ------------------ | ---------------------------------------------------------- |
| **Product**        | Demoblaze - "Product Store" online electronics storefront  |
| **Document owner** | Product Management                                         |
| **Status**         | Draft v1.0 - for design and engineering kickoff            |
| **Release target** | v1.0 (MVP)                                                 |
| **Platform**       | Responsive web (desktop first, works on tablet and mobile) |

---

## 1. Overview

### 1.1 Vision

Make buying consumer electronics online simple enough that a first-time visitor can find a phone, laptop or monitor, understand what it costs, and complete a purchase in a couple of minutes, without needing an account.

### 1.2 Problem statement

Shoppers who want a specific kind of device are forced to wade through large marketplaces full of filters, sponsored results, hidden fees and mandatory sign-ups. They want to pick a category, compare a few options with clear prices, and buy.

### 1.3 Product summary

Demoblaze is a focused web store with a small, curated catalog organised into three categories: **Phones**, **Laptops** and **Monitors**. Visitors browse the catalog, open a product to read its description and price, add items to a cart, and place an order by providing delivery and card details. Registration is optional. Visitors can also contact the store and learn about the company.

### 1.4 Goals

| #   | Goal                                               | How we will know                                                         |
| --- | -------------------------------------------------- | ------------------------------------------------------------------------ |
| G1  | A visitor can find a product within seconds        | Visitor reaches a product page in 3 clicks or fewer from the home page   |
| G2  | Prices are clear and trustworthy                   | Every product shows its price, and the price states that tax is included |
| G3  | Checking out is quick and does not need an account | Guest checkout is available; checkout completes in one dialog            |
| G4  | Mistakes are caught early and explained            | Every form blocks incomplete input and tells the user what is missing    |
| G5  | Customers can reach us                             | Contact form and store contact details are available from every page     |

### 1.5 Non-goals for v1.0

- Product search by keyword, sorting, price or brand filters
- Product reviews, ratings and wishlists
- Order history, saved addresses, saved cards and user profile pages
- Real payment processing, shipping rate calculation, discount codes and tax calculation
- Inventory management and stock levels
- Multi-language and multi-currency support
- Admin or back-office tools

---

## 2. Target users

### 2.1 Personas

**Priya - the focused buyer.** Knows she wants a new phone and has a budget. Wants to open the Phones category, scan names and prices, read a short description and buy. Does not want to create an account.

**Rahul - the comparer.** Is deciding between a few laptops. Moves between category pages and product pages, adds more than one item to the cart, and reviews the total before paying.

**Meera - the returning customer.** Has an account and expects to log in quickly. Wants a clear confirmation of her order for her records.

**Sam - the person with a question.** Is not sure about a product and wants to message the store or find a phone number or address.

### 2.2 Key user journeys

1. **Browse and buy as a guest:** Home -> choose category -> open product -> add to cart -> review cart -> place order -> see confirmation.
2. **Compare options:** Home -> Phones -> open product -> back -> Laptops -> open product -> add both to cart -> review total.
3. **Create an account and log in:** Sign up -> receive confirmation -> log in.
4. **Ask a question:** Contact -> fill message -> send -> see acknowledgement.
5. **Learn about us:** About us -> watch the company video -> close.

---

## 3. Scope

### 3.1 In scope for v1.0

| Area              | Summary                                                             |
| ----------------- | ------------------------------------------------------------------- |
| Global navigation | Header with brand, Home, Contact, About us, Cart, Log in, Sign up   |
| Home page         | Promotional banner, category list, product grid with paging, footer |
| Category browsing | Filter the product grid by Phones, Laptops or Monitors              |
| Product detail    | Name, image, price, description and an Add to cart action           |
| Cart              | List of added items, remove item, running total, Place Order        |
| Checkout          | Single order dialog, validation, order confirmation                 |
| Accounts          | Sign up and log in with username and password, log out              |
| Contact           | Message form in a dialog                                            |
| About us          | Company video in a dialog                                           |
| Footer            | Company description and contact details on every page               |

### 3.2 Page map

| Page / surface     | Address                | Purpose                                    |
| ------------------ | ---------------------- | ------------------------------------------ |
| Home               | `/index.html`          | Entry point, category and product browsing |
| Product detail     | `/prod.html?idp_=<id>` | Show one product and allow add to cart     |
| Cart               | `/cart.html`           | Review items and start checkout            |
| Contact dialog     | Opens over any page    | Send a message to the store                |
| About us dialog    | Opens over any page    | Play the company video                     |
| Sign up dialog     | Opens over any page    | Create an account                          |
| Log in dialog      | Opens over any page    | Authenticate an existing user              |
| Place order dialog | Opens over Cart        | Collect order details and pay              |

---

## 4. Functional requirements

Priority: **P0** = must have for launch, **P1** = should have, **P2** = nice to have.

### 4.1 Global navigation (header)

The header appears on every page.

| ID    | Requirement                                                                                                                  | Priority |
| ----- | ---------------------------------------------------------------------------------------------------------------------------- | -------- |
| NAV-1 | The header shows the brand name "PRODUCT STORE" at the left. Selecting it takes the user to the Home page.                   | P0       |
| NAV-2 | The header contains these links, in order: **Home**, **Contact**, **About us**, **Cart**, **Log in**, **Sign up**.           | P0       |
| NAV-3 | The link for the current page is visibly marked as current.                                                                  | P1       |
| NAV-4 | **Contact** and **About us** open a dialog on top of the current page. The user does not lose their place.                   | P0       |
| NAV-5 | **Cart** opens the Cart page.                                                                                                | P0       |
| NAV-6 | **Log in** and **Sign up** open dialogs on top of the current page.                                                          | P0       |
| NAV-7 | When a user is logged in, **Log in** and **Sign up** are replaced by a greeting with the user's name and a **Log out** link. | P0       |

### 4.2 Home page

| ID     | Requirement                                                                                                                                                                                | Priority |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| HOME-1 | The page title is "STORE".                                                                                                                                                                 | P0       |
| HOME-2 | A promotional banner (carousel) with **three** slides sits below the header. It advances automatically and has Previous and Next controls and slide indicators.                            | P1       |
| HOME-3 | Beside the product grid is a vertical list headed **CATEGORIES** with three entries: **Phones**, **Laptops**, **Monitors**.                                                                | P0       |
| HOME-4 | The product grid shows the full catalog by default, before any category is selected.                                                                                                       | P0       |
| HOME-5 | The grid shows at most **9 products per page**. **Previous** and **Next** controls move between pages. Previous is unavailable on the first page and Next is unavailable on the last page. | P0       |
| HOME-6 | Each product card shows an image, the product name, the price and a short description. The image and name both link to the product's detail page.                                          | P0       |
| HOME-7 | The footer shows "About Us" text, "Get in Touch" contact details and the copyright line (see section 4.9).                                                                                 | P0       |

### 4.3 Category browsing

| ID    | Requirement                                                                                                                         | Priority |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| CAT-1 | Selecting a category replaces the product grid with only the products in that category, without reloading the whole page.           | P0       |
| CAT-2 | The grid for a category contains every product assigned to that category and no others.                                             | P0       |
| CAT-3 | A product belongs to exactly one category.                                                                                          | P0       |
| CAT-4 | Selecting a different category replaces the grid again. The user can always return to the full catalog with Home or the brand link. | P0       |
| CAT-5 | The selected category is visually highlighted.                                                                                      | P2       |
| CAT-6 | Category pages show the same product card layout as the full catalog.                                                               | P0       |

### 4.4 Product detail page

| ID     | Requirement                                                                                                                                                       | Priority |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| PROD-1 | Each product has its own page, identified by a product id in the address, so it can be bookmarked and shared.                                                     | P0       |
| PROD-2 | The page shows the product name as the main heading.                                                                                                              | P0       |
| PROD-3 | The page shows the price in US dollars, with the note **"\*includes tax"** beside it.                                                                             | P0       |
| PROD-4 | The page shows a **Product description** section with the full description text.                                                                                  | P0       |
| PROD-5 | The page shows the product image.                                                                                                                                 | P0       |
| PROD-6 | An **Add to cart** button is available below the description.                                                                                                     | P0       |
| PROD-7 | Selecting **Add to cart** adds one unit of the product to the cart and shows an acknowledgement message: **"Product added"**. The user stays on the product page. | P0       |
| PROD-8 | The header, footer and navigation remain available on the product page.                                                                                           | P0       |

### 4.5 Cart

| ID     | Requirement                                                                                                                   | Priority |
| ------ | ----------------------------------------------------------------------------------------------------------------------------- | -------- |
| CART-1 | The Cart page has a **Products** table with the columns **Pic**, **Title**, **Price** and a remove control.                   | P0       |
| CART-2 | Each item added appears as one row showing its image, name and price.                                                         | P0       |
| CART-3 | The same product added twice appears as two rows.                                                                             | P1       |
| CART-4 | Each row has a **Delete** link. Selecting it removes that row and updates the total immediately.                              | P0       |
| CART-5 | A **Total** shows the sum of all item prices and updates whenever items are added or removed.                                 | P0       |
| CART-6 | A **Place Order** button starts checkout (section 4.6).                                                                       | P0       |
| CART-7 | The cart is kept for the visitor's browsing session, so items are still there after moving between pages.                     | P0       |
| CART-8 | An empty cart shows an empty table and a total of zero or no total. Place Order must not complete an order for an empty cart. | P0       |

### 4.6 Checkout - Place order

Checkout is a single dialog opened from the Cart page. No account is required.

| ID     | Requirement                                                                                                                                                                                     | Priority |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| CHK-1  | The dialog is titled **Place order** and shows the cart **Total** at the top.                                                                                                                   | P0       |
| CHK-2  | The dialog collects: **Name**, **Country**, **City**, **Credit card**, **Month**, **Year**.                                                                                                     | P0       |
| CHK-3  | **Name** and **Credit card** are mandatory. If either is empty when the user selects **Purchase**, the order is not placed and the message **"Please fill out Name and Creditcard."** is shown. | P0       |
| CHK-4  | Country, City, Month and Year are optional in v1.0.                                                                                                                                             | P1       |
| CHK-5  | The dialog has **Close** and **Purchase** buttons. Close dismisses the dialog and keeps the cart unchanged.                                                                                     | P0       |
| CHK-6  | On a valid **Purchase**, the dialog is replaced by a confirmation: **"Thank you for your purchase!"**                                                                                           | P0       |
| CHK-7  | The confirmation shows: an **order Id**, the **Amount** with currency (USD), the **Card Number** entered, the **Name** entered, and the **Date** of the order.                                  | P0       |
| CHK-8  | Selecting **OK** on the confirmation closes it, empties the cart and returns the user to the Home page.                                                                                         | P0       |
| CHK-9  | Each order gets a unique order Id.                                                                                                                                                              | P0       |
| CHK-10 | For v1.0 the payment step is simulated: the card is not charged. (Real payment is a non-goal; see section 1.5.)                                                                                 | P0       |

### 4.7 Accounts

Accounts are optional and exist so returning customers can identify themselves. In v1.0 an account is only a username and password.

**Sign up**

| ID    | Requirement                                                                                                                    | Priority |
| ----- | ------------------------------------------------------------------------------------------------------------------------------ | -------- |
| ACC-1 | **Sign up** opens a dialog titled **Sign up** with **Username** and **Password** fields and **Close** and **Sign up** buttons. | P0       |
| ACC-2 | If either field is empty, no account is created and the message **"Please fill out Username and Password."** is shown.         | P0       |
| ACC-3 | If the username is already taken, no account is created and the message **"This user already exist."** is shown.               | P0       |
| ACC-4 | If the username is new, the account is created and the user receives a success message.                                        | P0       |
| ACC-5 | Usernames are unique.                                                                                                          | P0       |

**Log in**

| ID     | Requirement                                                                                                                 | Priority |
| ------ | --------------------------------------------------------------------------------------------------------------------------- | -------- |
| ACC-6  | **Log in** opens a dialog titled **Log in** with **Username** and **Password** fields and **Close** and **Log in** buttons. | P0       |
| ACC-7  | Empty fields are blocked with a message asking the user to fill out both.                                                   | P0       |
| ACC-8  | If the username does not exist the message **"User does not exist."** is shown.                                             | P0       |
| ACC-9  | If the username exists but the password is wrong the message **"Wrong password."** is shown.                                | P0       |
| ACC-10 | On success the dialog closes and the header shows **"Welcome <username>"** with a **Log out** link (see NAV-7).             | P0       |
| ACC-11 | **Log out** returns the header to its signed-out state.                                                                     | P0       |
| ACC-12 | The login state persists while the user moves between pages in the same session.                                            | P1       |

### 4.8 Contact

| ID     | Requirement                                                                                                                   | Priority |
| ------ | ----------------------------------------------------------------------------------------------------------------------------- | -------- |
| CONT-1 | **Contact** opens a dialog titled **New message** with the fields **Contact Email**, **Contact Name** and **Message**.        | P0       |
| CONT-2 | The dialog has **Close** and **Send message** buttons.                                                                        | P0       |
| CONT-3 | On **Send message** the message is submitted and the user sees **"Thanks for the message!!"**, after which the dialog closes. | P0       |
| CONT-4 | **Close** (or the x) dismisses the dialog without sending.                                                                    | P0       |
| CONT-5 | Reasonable validation (an email that looks like an email, a non-empty message) is applied in a later release (P2).            | P2       |

### 4.9 About us and footer

| ID      | Requirement                                                                                                                                                                                                                               | Priority |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| ABOUT-1 | **About us** opens a dialog titled **About us** containing a company video player.                                                                                                                                                        | P1       |
| ABOUT-2 | The player has standard controls (play, mute, progress, fullscreen) and the dialog can be closed with **Close** or the x.                                                                                                                 | P1       |
| ABOUT-3 | The footer on every page has an **About Us** paragraph: "We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality." | P0       |
| ABOUT-4 | The footer has a **Get in Touch** block with: Address **2390 El Camino Real**, Phone **+440 123456**, Email **demo@blazemeter.com**.                                                                                                      | P0       |
| ABOUT-5 | The footer shows the brand name **PRODUCT STORE** and the line **"Copyright (c) Product Store"**.                                                                                                                                         | P0       |

---

## 5. Launch catalog

The catalog at launch has **15 products** across three categories. Prices are in US dollars and include tax. Every product also has a description and an image.

### 5.1 Phones (7)

| Product           | Price |
| ----------------- | ----- |
| Samsung galaxy s6 | $360  |
| Nokia lumia 1520  | $820  |
| Nexus 6           | $650  |
| Samsung galaxy s7 | $800  |
| Iphone 6 32gb     | $790  |
| Sony xperia z5    | $320  |
| HTC One M9        | $700  |

### 5.2 Laptops (6)

| Product             | Price  |
| ------------------- | ------ |
| Sony vaio i5        | $790   |
| Sony vaio i7        | $790   |
| MacBook air         | $700   |
| Dell i7 8gb         | $700   |
| 2017 Dell 15.6 Inch | $700   |
| MacBook Pro         | $1,100 |

### 5.3 Monitors (2)

| Product          | Price |
| ---------------- | ----- |
| Apple monitor 24 | $400  |
| ASUS Full HD     | $230  |

### 5.4 Catalog rules

- The home page shows all 15 products across two pages: the first page has 9, the second has 6.
- Product names, prices and descriptions are content owned by Merchandising and are changed through content updates, not code changes.
- Prices are whole dollar amounts in v1.0.

---

## 6. User experience requirements

| ID   | Requirement                                                                                                                                                               |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UX-1 | The visual style is clean and product-led: product images and prices are the most prominent elements on every grid and detail page.                                       |
| UX-2 | Dialogs (Contact, About us, Sign up, Log in, Place order) open over the current page, can be closed with the x or a **Close** button, and never navigate away.            |
| UX-3 | Short confirmations and error messages ("Product added", "Please fill out Name and Creditcard.", and so on) appear as clear, blocking messages the user must acknowledge. |
| UX-4 | Product grids are visually consistent: same card size, image ratio and spacing.                                                                                           |
| UX-5 | Switching categories feels instant and does not scroll the user back to the top of the page unexpectedly.                                                                 |
| UX-6 | Every interactive element is reachable and operable with the keyboard, and dialogs trap focus until closed.                                                               |
| UX-7 | The layout adapts to tablet and mobile widths: the category list moves above the grid and product cards stack in fewer columns.                                           |

---

## 7. Non-functional requirements

| Area            | Requirement                                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Performance     | Home page is usable within 3 seconds on a typical broadband connection. Category switch updates the grid in under 1 second. |
| Availability    | 99.5% monthly uptime for the storefront.                                                                                    |
| Compatibility   | Latest two versions of Chrome, Edge, Firefox and Safari on desktop; Chrome and Safari on mobile.                            |
| Accessibility   | Meets WCAG 2.1 AA for contrast, keyboard use, focus order, labels on all form fields and text alternatives for images.      |
| Security        | All traffic over HTTPS. Passwords are never stored in plain text. Card numbers are not stored by the store in v1.0.         |
| Privacy         | Collect only the data needed to take an order or answer a message. State how contact and order details are used.            |
| Reliability     | Failed requests (for example, loading products) show a friendly retry message rather than a blank page.                     |
| Maintainability | Catalog content is data-driven so products can change without a new release.                                                |
| Analytics       | See section 8.                                                                                                              |

---

## 8. Success metrics and analytics

### 8.1 Metrics

| Metric                                          | Target for first 90 days |
| ----------------------------------------------- | ------------------------ |
| Visit-to-product-view rate                      | 60% or higher            |
| Product-view-to-add-to-cart rate                | 15% or higher            |
| Cart-to-order completion rate                   | 40% or higher            |
| Median time from landing to order               | Under 4 minutes          |
| Checkout validation error rate                  | Under 10% of attempts    |
| Contact messages answered within 1 business day | 95%                      |

### 8.2 Events to track

`page_view`, `category_selected` (category), `pagination_clicked` (direction), `product_viewed` (product id), `add_to_cart` (product id, price), `cart_item_removed`, `checkout_started`, `checkout_validation_failed`, `order_completed` (order id, amount), `signup_completed`, `login_success`, `login_failed` (reason), `contact_message_sent`, `about_video_opened`.

---

## 9. Out-of-scope ideas for later releases

- Keyword search, sorting and filtering by price or brand
- Order history and re-order
- Quantity selector and stock availability messages
- Real payment gateway, tax and shipping calculation
- Email confirmations for orders and contact messages
- Product reviews and ratings
- More categories (tablets, accessories, audio)
- Password reset and social login
- Promotional codes

---

## 10. Release plan

| Phase                | Content                                                                    |
| -------------------- | -------------------------------------------------------------------------- |
| Milestone 1 - Browse | Header, Home, categories, product grid with paging, product detail, footer |
| Milestone 2 - Buy    | Cart, Place order dialog, validation, order confirmation                   |
| Milestone 3 - Engage | Sign up, Log in, Log out, Contact, About us video                          |
| Milestone 4 - Polish | Accessibility pass, responsive layout, analytics, performance tuning       |
| Launch               | Internal acceptance, soft launch to a small audience, then general release |

### Launch criteria

- All P0 requirements are implemented and accepted.
- All P0 user journeys in section 2.2 pass end to end.
- No open severity 1 or 2 defects.
- Accessibility and performance targets in section 7 are met.

---

## 11. Acceptance criteria for key journeys

**Browse by category**

- Given I am on the Home page, when I select **Laptops**, then only the six laptops are shown and the other categories' products are not.
- Given I am on the Home page, when I select **Monitors**, then exactly two products are shown.
- Given I am on the first page of the full catalog, then **Previous** is unavailable; when I select **Next**, the remaining six products appear and **Next** is unavailable.

**Add to cart and review**

- Given I am on a product page, when I select **Add to cart**, then I see "Product added", and when I open the Cart the product is listed with its image, name and price and the Total equals the sum of prices.
- Given the cart has two items, when I delete one, then only the other remains and the Total updates.

**Place order**

- Given I have items in the cart, when I open **Place Order** and select **Purchase** with Name and Credit card empty, then I see "Please fill out Name and Creditcard." and no order is created.
- Given I enter a name and credit card number, when I select **Purchase**, then I see "Thank you for your purchase!" with the order id, amount, card number, name and date, and selecting **OK** returns me to Home with an empty cart.

**Accounts**

- Given a username that is already taken, when I sign up with it, then I see "This user already exist."
- Given an unknown username, when I log in, then I see "User does not exist."
- Given a known username and a wrong password, when I log in, then I see "Wrong password."
- Given valid credentials, when I log in, then the header shows "Welcome <username>" and a Log out link.

**Contact and About us**

- Given I open **Contact**, when I fill email, name and message and select **Send message**, then I see "Thanks for the message!!".
- Given I open **About us**, then a video player is shown and I can close the dialog.

---

## 12. Risks and open questions

| #   | Risk / question                                                                 | Owner         | Plan                                                          |
| --- | ------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------- |
| R1  | Simulated payment may confuse users who expect a real charge.                   | Product       | Make it clear this is a demo; decide before public launch.    |
| R2  | Only Name and Credit card are mandatory, so orders could lack delivery details. | Product       | Make Country, City, Month, Year mandatory in v1.1.            |
| R3  | Blocking message boxes are intrusive.                                           | Design        | Replace with inline messages in a later release.              |
| R4  | Accounts have no password rules or recovery.                                    | Security      | Add rules and reset flow before real customer data is stored. |
| R5  | No stock information; users could buy unavailable products.                     | Merchandising | Introduce availability in a later release.                    |
| Q1  | Should Contact validate the email format at launch?                             | Product       | Decide in design review.                                      |
| Q2  | Should the cart persist across sessions for logged-in users?                    | Product       | Decide before Milestone 3.                                    |
