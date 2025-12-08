import { useNavigate } from 'react-router-dom';
import '../CSS/Home.css'
function Home(){

 const navigate = useNavigate();

    return(
    <>
   <div className='Header'>
<div className='header-img'><h1 className='content'>Welcome to <span>your own Restaurant</span></h1>
<h3 className='offers'>we have many offers for you where you can choose your own taste and food .
    <br /> We have any 3 Burger Free of charge .
    <br />Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dicta ullam quae illum. <br />Fugit natus ullam quod ab asperiores, rem quos, quae consectetur, velit odit vero consequuntur reprehenderit corporis dolorum! </h3>

<button type="submit" className='order-now'onClick={() => navigate('/about')} >Oreder Now </button>
</div>
   </div>
 <div className='second-div'>
    <div className='res-img'>
       
    </div>
    <div className='Who'>
        <p className='tell'>Who WE Are ? </p>
        <p className='explain'>
          We are a modern restaurant committed to delivering great taste. <br />
We use premium ingredients to ensure freshness in every bite. <br />
Our team works daily to prepare dishes with love and passion. <br />
We focus on comfort, flavor, and a delightful food experience. <br />
Your satisfaction inspires us to serve better every day.
</p>

<button type='submit' onClick={() => navigate('/about')} className='menu'>
                See Menu
              </button>
    </div>

 </div>
 <div className='third-div'> 
  <div className='img-container'>
    <div className='first-img'></div>
    <p className='about food'>South Indian Food <br /> dosa and many more </p>
    <button>Order now</button>
  </div>

  <div className='img-container'>
    <div className='second-img'></div>
    <p className='about food'>Chinies food  <br /> Manchow soup </p>
    <button>Order now</button>
  </div>

  <div className='img-container'>
    <div className='third-img'></div>
    <p className='about food'>Chinies food <br /> Noodles </p>
    <button>Order now</button>
  </div>

  <div className='img-container'>
    <div className='fourth-img'></div>
    <p className='about food'>Indian food <br /> Chhole kulche </p>
    <button>Order now</button>
  </div>

  <div className='img-container'>
    <div className='fifth-img'></div>
    <p className='about food'>Indian food <br /> Paneer fried rice </p>
    <button>Order now</button>
  </div>

  <div className='img-container'>
    <div className='six-img'></div>
    <p className='about food'>Chinies food <br />Pasta </p>
    <button>Order now</button>
  </div>
</div>

    </>
    )
}
export default Home;