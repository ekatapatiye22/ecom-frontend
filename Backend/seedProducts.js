import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import Product from './model/productModel.js';

dotenv.config();
connectDb();

const products = [
  {
    "name": "Classic Crewneck T-Shirt",
    "description": "A timeless essential, this soft cotton t-shirt is perfect for everyday wear. Features a comfortable crewneck and a classic fit.",
    "price": 75.50,
    "image": "https://nobero.com/cdn/shop/files/white_855177b5-5621-4a4b-a0d1-9060b89a6a69.jpg?v=1711979035"
  },
  {
    "name": "Slim Fit Denim Jeans",
    "description": "Crafted from durable stretch denim, these slim-fit jeans offer both comfort and style. A versatile addition to any wardrobe.",
    "price": 90.50,
    "image": "https://cdn.muftijeans.in/media/catalog/product/s/s/ss-24_4000x5000-04-10-24_mft-29430-s-170-mid-blue_1_mft-29430-s-170-mid-blue.jpg"
  },
  {
    "name": "Oversized Fleece Hoodie",
    "description": "Stay cozy in our ultra-soft oversized hoodie. Made with a premium fleece blend, it's perfect for lounging or casual outings.",
    "price": 55.50,
    "image": "https://m.media-amazon.com/images/I/71MBQp93OQL._UY1100_.jpg"
  },
  {
    "name": "Floral Print Sundress",
    "description": "A light and airy sundress with a vibrant floral pattern. Features adjustable spaghetti straps and a flattering A-line silhouette.",
    "price": 68.00,
    "image": "https://littleboxindia.com/cdn/shop/files/Floral_Print_Tie_Waist_Spring_Summer_Cami_Dress.jpg?v=1741076474&width=1024"
  },
  {
    "name": "Modern Chino Pants",
    "description": "A modern take on a classic. These chino pants are made with a slight stretch for maximum comfort and a slim, tailored fit.",
    "price": 62.00,
    "image": "https://us.oneill.com/cdn/shop/files/FA4109106W_KHA_9_1ee99773-0ba7-4f80-bdac-eb7abb041b8d_1200x1200.jpg?v=1724955523"
  },
  {
    "name": "Cotton Linen Shirt",
    "description": "Lightweight and breathable, this cotton-linen blend shirt keeps you cool and stylish all day long. Perfect for casual and semi-formal wear.",
    "price": 58.00,
    "image": "https://wrogn.com/cdn/shop/files/nrg33pm8j35cfp8suenc.webp?v=1745845596"
  },
  {
    "name": "Puffer Jacket",
    "description": "A warm, lightweight puffer jacket with water-resistant fabric and zip pockets. Ideal for chilly days and outdoor adventures.",
    "price": 120.00,
    "image": "https://www.cernucci.com/cdn/shop/files/SH-AWOW17DHW-W-CH-15.jpg?v=1730474614&width=800"
  },
  {
    "name": "Athletic Joggers",
    "description": "Soft, flexible joggers designed for comfort and mobility. Features an elastic waistband, drawstrings, and ankle cuffs.",
    "price": 49.99,
    "image": "https://m.media-amazon.com/images/I/915VM4vg1EL._UY1100_.jpg"
  },
  {
    "name": "Plaid Flannel Shirt",
    "description": "A rugged yet soft flannel shirt featuring a timeless plaid design. Can be worn on its own or layered for a casual look.",
    "price": 65.00,
    "image": "https://m.media-amazon.com/images/I/81uYtzZfbyL._UY1100_.jpg"
  },
  {
    "name": "High-Waist Skinny Jeans",
    "description": "Stylish and form-fitting, these high-waist skinny jeans hug your curves while providing all-day comfort and stretch.",
    "price": 82.00,
    "image": "https://d1pdzcnm6xgxlz.cloudfront.net/bottoms/8905875192862-9.jpg"
  },
  {
    "name": "Wool Blend Overcoat",
    "description": "Elevate your look with this sophisticated wool-blend overcoat. Features a structured fit and premium button detailing.",
    "price": 150.00,
    "image": "https://tedbaker.co.za/cdn/shop/files/AW23_WILDING_273507_TAN_1.jpg?v=1725209472"
  },
  {
    "name": "Graphic Print T-Shirt",
    "description": "Express your personality with this bold graphic tee made from 100% cotton. Perfect for casual weekends.",
    "price": 40.00,
    "image": "https://veirdo.in/cdn/shop/files/ai_creative_0000_Layer_6.jpg?v=1754546584"
  },
  {
    "name": "Casual Denim Jacket",
    "description": "A classic denim jacket with a modern edge. Pairs effortlessly with any outfit for a timeless, laid-back vibe.",
    "price": 95.00,
    "image": "https://whatson.guide/wp-content/uploads/2024/03/Casual-and-Classic.webp"
  },
  {
    "name": "Knit Sweater",
    "description": "Soft and cozy knit sweater featuring a ribbed texture. Perfect for layering during cool weather.",
    "price": 70.00,
    "image": "https://i.etsystatic.com/23290712/r/il/75a519/4571415077/il_1080xN.4571415077_sz6n.jpg"
  },
  {
    "name": "Women's Blazer",
    "description": "A chic tailored blazer that adds polish to any outfit. Crafted with a stretch blend for comfort and mobility.",
    "price": 110.00,
    "image": "https://i.pinimg.com/736x/65/c7/5c/65c75ca1ce2ce7f2ddd1009db540176a.jpg"
  },
  {
    "name": "Cargo Utility Pants",
    "description": "Functional and fashionable cargo pants with multiple pockets and adjustable hems. Perfect for street-style looks.",
    "price": 75.00,
    "image": "https://us.strauss.com/cdn/shop/files/Work-Pants-e.s.motion-ten_USA_granite_1.jpg?v=1736415921&width=1000"
  },
  {
    "name": "Striped Polo Shirt",
    "description": "A soft cotton polo shirt with classic stripes and a two-button placket. A versatile piece for smart-casual outfits.",
    "price": 55.00,
    "image": "https://thehouseofrare.com/cdn/shop/files/karen-mens-polo-dusky-blue27624_d60a32e1-bbff-4eb9-9f28-9472e19e4092.jpg?v=1743585388"
  },
  {
    "name": "Sleeveless Crop Top",
    "description": "Trendy sleeveless crop top with a snug fit and soft cotton stretch fabric. Great for layering or wearing solo.",
    "price": 39.00,
    "image": "https://img.tatacliq.com/images/i12/437Wx649H/MP000000018167701_437Wx649H_202306300403471.jpeg"
  },
  {
    "name": "Relaxed Fit Shorts",
    "description": "Comfortable cotton shorts with a relaxed fit, elastic waistband, and side pockets. Ideal for summer wear.",
    "price": 45.00,
    "image": "https://m.media-amazon.com/images/I/81M46Wwk2nL._UY1100_.jpg"
  },
  {
    "name": "Maxi Wrap Dress",
    "description": "Elegant wrap-style maxi dress with a soft flowy fabric and belted waist for a flattering silhouette.",
    "price": 89.00,
    "image": "https://m.media-amazon.com/images/I/81iFSus1IsL._UY1100_.jpg"
  },
  {
    "name": "Faux Leather Jacket",
    "description": "Edgy faux leather jacket with zip detailing and a slim fit design. Adds instant attitude to any outfit.",
    "price": 130.00,
    "image": "https://images.meesho.com/images/products/452281214/cjova_512.jpg"
  },
  {
    "name": "V-Neck Cardigan",
    "description": "Lightweight knit cardigan featuring a deep V-neck and button front closure. Perfect for layering.",
    "price": 60.00,
    "image": "https://i.pinimg.com/736x/6b/1b/e9/6b1be97e91ca3d6e8a56b33162a561c7.jpg"
  },
  {
    "name": "Men Formal Shirt",
    "description": "Crisp cotton formal shirt designed for business and formal occasions. Features a slim fit and button cuffs.",
    "price": 72.00,
    "image": "https://www.beyoung.in/api/cache/catalog/products/festive_sale/6_sept/final/brown_jacquard_round_textured_shirt_base_06_09_2025_400x533.jpg"
  },
  {
    "name": "Pleated Midi Skirt",
    "description": "Chic pleated midi skirt crafted from satin-blend fabric. Flowy and feminine, ideal for day or night wear.",
    "price": 78.00,
    "image": "https://www.astrthelabel.com/cdn/shop/files/240516_ASTR_0407_1200x.jpg?v=1719254954"
  },
  {
    "name": "Ribbed Tank Top",
    "description": "Classic ribbed tank top made from stretch cotton. A wardrobe essential for layering or wearing solo.",
    "price": 30.00,
    "image": "https://assets.ajio.com/medias/sys_master/root/20240112/x5x2/65a0e9a354c30e6276a5d845/-473Wx593H-466551228-seagreen-MODEL.jpg"
  },
  {
    "name": "Pajama Lounge Set",
    "description": "Cozy two-piece loungewear set made from soft jersey fabric. Includes a relaxed-fit top and matching bottoms.",
    "price": 65.00,
    "image": "https://www.necesera.com/cdn/shop/products/Necesera0504_f251fb37-2a09-4521-a929-b1b9ed7a771e.jpg?v=1668683812&width=1080"
  },
  {
    "name": "Men Bomber Jacket",
    "description": "Lightweight bomber jacket with ribbed hems and a sleek zip-up front. Perfect for layering in cool weather.",
    "price": 99.00,
    "image": "https://i5.walmartimages.com/asr/3dd69566-96e8-4431-8c80-a07435db6159.8b9aa9e36d3c5c1d4816eae5be8d121d.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"
  },
  {
    "name": "Women Trench Coat",
    "description": "Timeless trench coat featuring a belted waist and double-breasted buttons. Made from premium cotton blend.",
    "price": 140.00,
    "image": "https://images-cdn.ubuy.co.in/65432eb608b36c1b330411dc-women-trench-coats-lightweight-long.jpg"
  },
 {
    "name": "Denim Skirt",
    "description": "Classic blue denim skirt with front slit and button closure. A versatile casual staple for every season.",
    "price": 60.00,
    "image": "https://i5.walmartimages.com/seo/Fulijie-Long-Jean-Skirts-For-Women-Long-Denim-Skirt-Jean-Skirts-Women-Womens-Skirts-Women-s-Retro-Button-Irregular-Split-Denim-High-Waist-Long-Skirt_f4649e60-241c-447f-b15c-cba273b14ffb.35f1deb1a53b097dff6cf121d38b4c41.jpeg"
  },
  {
    "name": "Turtle Neck Sweater",
    "description": "Elegant turtle neck sweater with a slim silhouette and soft knit finish. Great for layering in winter.",
    "price": 85.00,
    "image": "https://images-cdn.ubuy.co.in/654e46559c037047f07a0463-angeun-mens-turtleneck-sweater-pullover.jpg"
  },
  {
    "name": "Printed Kurta Set",
    "description": "Traditional cotton kurta set with intricate prints and a comfortable fit. Ideal for festive and casual wear.",
    "price": 95.00,
    "image": "https://taractara.com/cdn/shop/products/white-floral-printed-hand-block-printed-cotton-kurta-set-with-dupatta-885735.jpg?v=1706182185"
  },
]

const importData = async () => {
  try {
    await Product.deleteMany(); // Clear existing products
    await Product.insertMany(products);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};


const destroyData = async () => {
  try {
    await Product.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
