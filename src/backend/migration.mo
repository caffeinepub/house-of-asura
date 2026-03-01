import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type Category = { #puffPrint; #heavyPrint; #limitedEdition };

  // Original Product without additionalImages
  type OldProduct = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Category;
    gsm : Nat;
    imageUrl : Text;
    inStock : Bool;
    sizes : [Text];
  };

  // Original actor type
  type OldActor = {
    owner : ?Principal;
    nextProductId : Nat;
    brandInfo : {
      tagline : Text;
      about : Text;
    };
    products : Map.Map<Nat, OldProduct>;
  };

  // New Product with additionalImages
  type NewProduct = {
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

  type NewActor = {
    owner : ?Principal;
    nextProductId : Nat;
    brandInfo : {
      tagline : Text;
      about : Text;
    };
    products : Map.Map<Nat, NewProduct>;
  };

  public func run(old : OldActor) : NewActor {
    let newProducts = old.products.map<Nat, OldProduct, NewProduct>(
      func(_id, oldProduct) {
        { oldProduct with additionalImages = [] };
      }
    );
    { old with products = newProducts };
  };
};
