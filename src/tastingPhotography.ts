// Unsplash serving suggestions. The second image is the Signature view.
const dishes: Record<string, string[]> = {
  "Crab Benedict": [
    "1785697249208-749c906b69b0"
  ],
  "Crab Bisque": [
    "1615309853522-6703ea6cc650"
  ],
  "Crab Broccoli Casserole": [
    "1606070781631-a7e961f84c9e"
  ],
  "Crab Burgers": [
    "1607877200924-1762edf69437"
  ],
  "Crab Artichoke Heart & Pasta Casserole": [
    "1602541770236-d2b65f51202c"
  ],
  "Crab & Corn Cakes": [
    "1612185533785-cc6f4c55030b"
  ],
  "Crab & Corn Chowder": [
    "1660899227222-b9fd7fe2e060"
  ],
  "Crab & Corn Soup": [
    "1665593998976-d957f2827fe7"
  ],
  "Crab & Cream Cheese Hors D'oeuvres": [
    "1695605302524-e6dd509cb170"
  ],
  "Crab & Cucumber Rolls": [
    "1648146299257-080ffe5968f8"
  ],
  "Crab & Green Onion Pie": [
    "1788245155991-78fcd1944899"
  ],
  "Chilean Sea Bass with Garlic": [
    "1519233991914-26a44330ccd7"
  ],
  "Citrus Scallops": [
    "1779333863055-9aaeb540cc4a"
  ],
  "Citrus Shrimp & Scallops": [
    "1737140790080-2476f8600131"
  ],
  "Corn & Crab Chowder": [
    "1612292699631-65af4d4a0be9"
  ],
  "Blue Crab Cakes with Cayenne Mayonnaise": [
    "1716959669846-18e5dbf1e355"
  ],
  "Broiled Salmon with Lime & Cilantro": [
    "1560717845-968823efbee1"
  ],
  "Citrus Grilled Jumbo Scallops": [
    "1587041069967-46182efac1f9"
  ],
  "Crab & Avocado Fritters": [
    "1647162264554-5f60af27f052"
  ],
  "Grilled Salmon with Honey Mustard Glaze": [
    "1641898378716-1f38ec04bb0f"
  ],
  "Crab Cakes with Basil Mayonnaise": [
    "1607095591644-9f97a2099c92"
  ],
  "Fish Piccata": [
    "1665401015549-712c0dc5ef85"
  ],
  "Pesto Salmon & Sea Scallops with Lemon/Garlic": [
    "1519708227418-c8fd9a32b7a2"
  ],
  "Creamy Tomato Bisque with Lump Crabmeat": [
    "1730312382513-62e9454f4797"
  ],
  "Grilled Fish Tacos with Green Salsa": [
    "1761314015375-96f615d56847"
  ],
  "Luxe Shrimp & Grits Brunch Bowl": [
    "1754573512901-99d953dfac75"
  ],
  "Lemon Berry Mascarpone Parfait": [
    "1588911550568-a57c5b30642c"
  ],
  "Fresh Corn Seafood Chowder": [
    "1665594051407-7385d281ad76"
  ],
  "Fresh Salmon With Tricolored Peppercorn Sauce": [
    "1784571246476-ae530d147e2e"
  ],
  "Grilled Salmon With Lemon & Thyme": [
    "1773113634819-8869cc893ea3"
  ],
  "Grilled Salmon With Potato & Watercress Salad": [
    "1560717845-968823efbee1"
  ],
  "Grilled Scallops & Kale With A Fresh Beet Salad": [
    "1650288016253-c1ec87f7c0ea"
  ],
  "Grilled Seafood Kabobs": [
    "1737140790470-d1c4e388a1b2"
  ],
  "Grilled Swordfish With Citrus Salsa": [
    "1665401015549-712c0dc5ef85"
  ],
  "Grilled Tuna Salad With Wasabi Dressing": [
    "1578687388049-079580e6eb2d"
  ],
  "Grilled Wasabi-Crusted Tuna": [
    "1626056087728-05c3d180911a"
  ],
  "Haddock & Sweetcorn Chowder": [
    "1660899227222-b9fd7fe2e060"
  ],
  "Holiday Seafood Bisque": [
    "1730312382513-62e9454f4797"
  ],
  "Honey Broiled Sea Scallops": [
    "1605759758891-430e7885631b"
  ],
  "Hot & Sour Seafood Soup": [
    "1768703321790-e09a80a46f2c"
  ],
  "Italian Fish Soup": [
    "1768703321790-e09a80a46f2c"
  ],
  "Italian Tuna Salad With Olives & Sun-Dried Tomatoes": [
    "1578687388049-079580e6eb2d"
  ],
  "Risotto With Crabmeat & Basil": [
    "1633964913295-ceb43826e7c9"
  ],
  "Weeknight Garlic Butter Chicken": [
    "1762631383520-df106b252f6a",
    "1730900737724-5b752e1ed3dd"
  ],
  "Creamy Family Chicken Pasta": [
    "1555949258-eb67b1ef0ceb",
    "1638890763825-e20495f6b819"
  ],
  "Grill Master Steak & Garlic Herb Butter": [
    "1774806288349-3d910c6a9334",
    "1778855400007-37cbd89592ef"
  ],
  "Grilled Honey-Lime Chicken": [
    "1777891258069-454e66f8bedc",
    "1555939594-58d7cb561ad1"
  ],
  "Pan-Seared Salmon with Lemon Cream": [
    "1580476262798-bddd9f4b7369",
    "1519708227418-c8fd9a32b7a2"
  ],
  "Chef-Style Mushroom Risotto": [
    "1609770424775-39ec362f2d94",
    "1791409287840-f56f8611bc84"
  ],
  "Classic Butter Croissants — Home Method": [
    "1623334044303-241021148842",
    "1763207291761-e27bb059d851"
  ],
  "Chocolate Ganache Tart": [
    "1616031037011-087000171abe",
    "1626803775151-61d756612f97"
  ],
  "Southern-Style Smothered Chicken": [
    "1764304733301-3a9f335f0c67",
    "1694579740719-0e601c5d2437"
  ],
  "Berry Mascarpone Parfaits": [
    "1530968313155-63d6a989fc6d",
    "1588911550568-a57c5b30642c"
  ],
  "Sheet-Pan Sausage, Peppers & Potatoes": [
    "1610631087218-f784839e48f1",
    "1610631087130-62fdc7918b7b"
  ],
  "Weeknight Beef Taco Bowls": [
    "1520066391310-428f06ebd602",
    "1668665771757-4d42737d295a"
  ],
  "Grill Master BBQ Burgers": [
    "1586190848861-99aa4a171e90"
  ],
  "Grilled Lemon-Garlic Shrimp Skewers": [
    "1688084468401-4938b073aef2"
  ],
  "Filet Mignon with Shallot Pan Sauce": [
    "1694345598429-00511c301452"
  ],
  "Seared Scallops with Cauliflower Purée": [
    "1587041069967-46182efac1f9"
  ],
  "Chef-Style Chicken Piccata": [
    "1608424414817-2f029ed49832"
  ],
  "Chef-Style Roasted Vegetable Orzo": [
    "1689793598873-d9759e94cb58"
  ],
  "Vanilla Bean Crème Brûlée": [
    "1615234435691-3b7bae98085e"
  ],
  "Classic Apple Galette": [
    "1624299831638-82c15fcafd2b"
  ],
  "Chocolate Lava Cakes": [
    "1673551490812-eaee2e9bf0ef"
  ],
  "Sunday Baked Mac & Cheese": [
    "1708184528301-b0dad28dded5"
  ]
};
const families: Record<string, string[]> = {
  "Chicken Breast": [
    "1762631383520-df106b252f6a"
  ],
  "Chicken Thighs": [
    "1777891258069-454e66f8bedc"
  ],
  "Salmon": [
    "1641898378716-1f38ec04bb0f"
  ],
  "Shrimp": [
    "1625943553852-781c6dd46faa"
  ],
  "Steak": [
    "1778855400007-37cbd89592ef"
  ],
  "Pork Chops": [
    "1652209898504-ea7f96b44580"
  ],
  "Turkey Cutlets": [
    "1764458074076-41d0cb0bf1dd"
  ],
  "Cod": [
    "1665401015549-712c0dc5ef85"
  ],
  "Portobello Mushrooms": [
    "1652088063505-d6d4d390b295"
  ],
  "Cauliflower Steaks": [
    "1699435560767-ad4d6b7dbeb2"
  ],
  "Vanilla Layer Cake": [
    "1789392511777-adf0a8bda564"
  ],
  "Butter Cupcakes": [
    "1615837197154-2e801f4bd294"
  ],
  "Shortbread Cookies": [
    "1531685932387-e60fae5f6163"
  ],
  "Fruit Tart": [
    "1614174486496-344ef3e9d870"
  ],
  "Cheesecake": [
    "1642588362129-03eeb0ba63e2"
  ],
  "Bread Pudding": [
    "1787337890449-d0e5f0065814"
  ],
  "Pound Cake": [
    "1632228930927-d95286a28b5c"
  ],
  "Scones": [
    "1531988254127-a3e045de15ca"
  ],
  "Hand Pies": [
    "1767379755386-1b213fb63c07"
  ],
  "Crumb Bars": [
    "1775170172323-a0127038e935"
  ]
};
export function servingPhoto(title: string, signature = false) {
  const name = title.replace(/^Fancy Eatz Signature /, '');
  const group = Object.keys(families).find(key => (' ' + name + ' ').includes(' ' + key + ' '));
  const photos = dishes[name] || (group && families[group]);
  if (!photos) return undefined;
  const id = (signature && photos[1]) || photos[0];
  return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=640&q=80';
}
