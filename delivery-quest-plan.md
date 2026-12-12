# Food delivery in Go To Ann Arbor

The player starts with a phone. Press **P** to choose from **100 possible trips** across ten stores and ten destinations. Accept one, collect the order at the storefront, then take it to the customer. The player can have **one active order** at a time.

## Player experience

| Order state | What the player sees | How the order advances |
|---|---|---|
| `queue` | The phone lists each store, its drop-off location and an **Accept order** button. | Accept an offer. The phone closes and GPS points to the store. |
| `picking_up` | A gold marker identifies the storefront. The HUD shows the store name and distance. | Approach on foot and press **F** at **Pick up order**. |
| `delivery` | The player carries a paper bag on foot. GPS switches directly to the customer, who waits under the marker. | Walk or drive to the destination. On foot, press **F** at **Drop off order**. |
| `delivered` | The customer holds the bag. A delivery confirmation appears and the delivery route and marker disappear. | The active slot clears immediately. Press **P** to choose another offer. |

During either active stage, **P** shows only the accepted trip, the next instruction and **Back to navigation**. Closing the phone leaves the trip intact. The player can use a car without making the car a required stop.

## Navigation and handoff

The minimap and full map follow the active delivery destination. It takes priority over the player's regular waypoint. The HUD reports straight-line distance. GPS follows streets until the player is within **35 m**, then draws a direct line to the handoff point.

An ordinary waypoint clears within 25 m. A delivery target stays visible until the player presses **F** on foot within **5.5 m** of the correct stop. Driving past, reaching the other stop first or pressing **F** to leave a car cannot complete a handoff.

Pickup points follow the storefront signs, offset toward the sidewalk. Customers stand at fixed outdoor meeting points near the landmarks. The two pools below can be paired freely.

| Pool | Locations |
|---|---|
| Stores | Comet Coffee, Frita Batidos, Northside Grill, Palio, Pita Kabob Grill, Real Seafood Company, Shalimar, Sparrow Market, Tios Mexican Cafe, Totoro Sushi |
| Drop-offs | Ann Arbor District Library, Bell Tower Hotel, Crisler Center, Hill Auditorium, Michigan League, Michigan Theater, Michigan Union, Rackham Building, Tower Plaza, Yost Ice Arena |

## Game integration

[`DeliveryQuest`](Web/js/delivery-quest.js) owns the queued orders and the single active order. Each order holds a store, a customer and one of the four states above. The current state determines the destination, so the phone, map and world agree on the next stop.

~~~mermaid
flowchart TD
    L["delivery-locations.js<br/>Stores and customer stops"] --> Q["DeliveryQuest<br/>Queue and active order"]
    P["delivery-phone.js<br/>Phone and HUD"] -->|Accept order| Q
    G["main.js<br/>Player input and position"] -->|F interaction or reset| Q
    Q -->|Offers and active trip| P
    Q -->|Destination| M["city-map.js<br/>Minimap and full map"]
    Q -->|Order state via main.js| S["delivery-scene.js<br/>Marker, customer and bag"]
~~~

The feature runs locally for one play session. Resetting the game clears the active trip and scene, then restores all offers. There is no saved order history, payment system or live dispatch service.

## Verification plan

Test the four order states, single active order, interaction distance and reset. Check the storefront and customer positions against game data. In Chrome, accept an order, drive to the store, get out and pick it up. Confirm both maps switch directly to the customer. Drive there, exit, hand over the bag and check that the route clears and another order can be accepted.
