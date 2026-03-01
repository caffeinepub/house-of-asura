import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Product types
  type Category = { #puffPrint; #heavyPrint; #limitedEdition };

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Category;
    gsm : Nat;
    imageUrl : Text;
    additionalImages : [Text];
    inStock : Bool;
    sizes : [Text];
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  // Brand Info type
  type BrandInfo = {
    tagline : Text;
    about : Text;
  };

  // Storage
  var owner : ?Principal = null;
  var nextProductId = 0;
  var brandInfo : BrandInfo = {
    tagline = "A brand with no purpose, soldered with an enigma.";
    about = "House of Asura is an apparel brand that blends unique designs with quality fabrics. Our collections feature both bold puff prints and intricate heavy prints, all crafted with 240 GSM material. We offer limited edition pieces to ensure exclusivity and cater to fashion enthusiasts who appreciate both comfort and style.";
  };

  let products = Map.empty<Nat, Product>();

  func isOwner(caller : Principal) : Bool {
    switch (owner) {
      case (null) { false };
      case (?o) { o == caller };
    };
  };

  public shared ({ caller }) func initialize() : async () {
    switch (owner, caller) {
      case (null, _) { owner := ?caller };
      case (?_, _) { Runtime.trap("Already initialized") };
    };
  };

  // Admin functions
  public shared ({ caller }) func addProduct(
    name : Text,
    description : Text,
    price : Nat,
    category : Category,
    imageUrl : Text,
    additionalImages : [Text],
    inStock : Bool,
    sizes : [Text],
  ) : async Nat {
    if (not isOwner(caller)) { Runtime.trap("Only owner can add products") };

    let product : Product = {
      id = nextProductId;
      name;
      description;
      price;
      category;
      gsm = 240;
      imageUrl;
      additionalImages;
      inStock;
      sizes;
    };
    products.add(nextProductId, product);
    nextProductId += 1;
    product.id;
  };

  public shared ({ caller }) func updateProduct(
    id : Nat,
    name : Text,
    description : Text,
    price : Nat,
    category : Category,
    imageUrl : Text,
    additionalImages : [Text],
    inStock : Bool,
    sizes : [Text],
  ) : async () {
    if (not isOwner(caller)) { Runtime.trap("Only owner can update products") };

    let product : Product = {
      id;
      name;
      description;
      price;
      category;
      gsm = 240;
      imageUrl;
      additionalImages;
      inStock;
      sizes;
    };
    products.add(id, product);
  };

  public shared ({ caller }) func removeProduct(id : Nat) : async () {
    if (not isOwner(caller)) { Runtime.trap("Only owner can remove products") };
    products.remove(id);
  };

  public shared ({ caller }) func updateBrandInfo(tagline : Text, about : Text) : async () {
    if (not isOwner(caller)) { Runtime.trap("Only owner can update brand info") };
    brandInfo := {
      tagline;
      about;
    };
  };

  // Query functions
  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    products.values().toArray().filter(func(p) { p.category == category }).sort();
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getBrandInfo() : async BrandInfo {
    brandInfo;
  };
};
