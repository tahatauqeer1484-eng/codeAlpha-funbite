import "./App.css";

function Menu({ addToCart }) {
  return (
    <div className="menu-page">
      <h1>Our Delicious Menu</h1>

      <div className="menu-container">
        <div className="menu-item1">
          <img src="burger11.png" alt="Zinger Burger" className="menu-image" />
          <h3>Zinger Burger</h3>
          <p>Price: Rs. 300</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 1, name: "Zinger Burger", price: 300 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="menu-item2">
          <img src="pizza.png" alt="Chicken Pizza" className="menu-image" />
          <h3>Chicken Pizza</h3>
          <p>Price: Rs. 1800</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 2, name: "Chicken Pizza", price: 1800 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="menu-item3">
          <img src="friees.png" alt="Loaded Fries" className="menu-image" />
          <h3>Loaded Fries</h3>
          <p>Price: Rs. 200</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 3, name: "Loaded Fries", price: 200 })}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <h1>Big Deals</h1>
      <div className="burger-container">
        <div className="deal1">
          <img src="burger2.png" alt="Burger Deal" className="deal-image" />
          <h3>Burger Deal</h3>
          <p>Price: Rs. 900</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 4, name: "Burger Deal", price: 900 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="deal2">
          <img src="burger5.png" alt="Pizza + Burger" className="deal-image" />
          <h3>Pizza + Burger</h3>
          <p>Price: Rs. 1800</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 5, name: "Pizza + Burger", price: 1800 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="deal3">
          <img src="burger4.png" alt="Pizza Deal" className="deal-image" />
          <h3>Pizza</h3>
          <p>Price: Rs. 1600</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 6, name: "Pizza", price: 1600 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="deal4">
          <img src="dealburger1.png" alt="Burger" className="deal-image" />
          <h3>Burger</h3>
          <p>Price: Rs. 600</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 7, name: "Burger", price: 600 })}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="deal8">
        <div className="drink">
          <img src="cocdrink.jpeg" alt="Regular Drink" className="coco" />
          <h2>Regular Drink</h2>
          <p>Price: Rs. 300</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 17, name: "Regular Drink", price: 300 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="drink2">
          <img src="cocdrink.jpeg" alt="Zero Drink" className="coco" />
          <h2>Zero Drink</h2>
          <p>Price: Rs. 300</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 18, name: "Zero Drink", price: 300 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="drinkss">
          <img src="icecold.jpeg" alt="Float / Splash" className="ice" />
          <h2>Float / Splash</h2>
          <p>Price: Rs. 300</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 19, name: "Float / Splash", price: 300 })}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <br />

      <div className="deal5">
        <div className="beefburger">
          <img src="beefburger.jpeg" alt="Beef Burgers" className="beef-burger" />
          <h2>Beef Burgers</h2>
          <p>Price: Rs. 1200</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 9, name: "Beef Burgers", price: 1200 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="big-breakfast">
          <img src="big breakfast.jpeg" alt="Big Breakfast" className="big-breakfast" />
          <h2>Big Breakfast</h2>
          <p>Price: Rs. 1000</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 10, name: "Big Breakfast", price: 1000 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="breakfast">
          <img src="breakfast.jpeg" alt="Breakfast" className="breakfast" />
          <h2>Breakfast</h2>
          <p>Price: Rs. 850</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 11, name: "Breakfast", price: 850 })}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="deal6">
        <div className="biscoff">
          <img src="biscoff.jpeg" alt="Biscoff" className="biscoff" />
          <h2>Biscoff</h2>
          <p>Price: Rs. 1000</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 12, name: "Biscoff", price: 1000 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="chocalatecream">
          <img src="chocalateice.jpeg" alt="Chocolate Ice Cream" className="ice-cream" />
          <h2>Chocolate Ice Cream</h2>
          <p>Price: Rs. 500</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 13, name: "Chocolate Ice Cream", price: 500 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="vanillacream">
          <img src="icreaamvanilla.jpeg" alt="Vanilla Ice Cream" className="ice-cream2" />
          <h2>Vanilla Ice Cream</h2>
          <p>Price: Rs. 500</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 14, name: "Vanilla Ice Cream", price: 500 })}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="deal7">
        <div className="rotti-deal">
          <img src="dealroti.jpeg" alt="Desi Pakwan" className="rotti" />
          <h2>Desi Pakwan</h2>
          <p>Price: Rs. 3500</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 15, name: "Desi Pakwan", price: 3500 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="kababdeal">
          <img src="deealkabab.jpeg" alt="Kabab Deal" className="kabab" />
          <h2>Kabab Deal</h2>
          <p>Price: Rs. 1350</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 16, name: "Kabab Deal", price: 1350 })}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="deal9">
        <div className="Donts">
          <img src="vanilladnt.jpeg" alt="Vanilla Donuts" className="donts" />
          <h2>Vanilla Donuts</h2>
          <p>Price: Rs. 500</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 20, name: "Vanilla Donuts", price: 500 })}
          >
            Add to Cart
          </button>
        </div>

        <div className="chocalateDonts">
          <img src="choclatedhonat.jpeg" alt="Chocolate Donuts" className="choc-donts" />
          <h2>Chocolate Donuts</h2>
          <p>Price: Rs. 500</p>
          <button
            className="carts-button"
            onClick={() => addToCart({ id: 21, name: "Chocolate Donuts", price: 500 })}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="maindeal">
        <img src="1600gealburger.png" alt="Big Burgers Deal" className="big-deal" />
        <h2>Big Burgers Deal</h2>
        <p>Price: Rs. 1600</p>
        <button
          className="carts-button"
          onClick={() => addToCart({ id: 8, name: "Big Burgers Deal", price: 1600 })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Menu;
