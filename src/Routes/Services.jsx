import image from '../assets/data images.jpg'
import image1 from '../assets/devops.jpg'
import image2 from '../assets/mutiu.jpeg.jpg'
import image3 from '../assets/webdev image.jpg'


const Services = () => {
  return (
    <>
    <div class="div5">
        <div class="img">
        <img src={image} alt=""/>
    </div>
        <h1>
           DevOps Engineering
        </h1><br/>
        <p class="p">
            Devops integrates and automates the work of software development and IT operations...
        </p><br/>
        <p class="read">
            <a href="data analytics">READ MORE <i class="fa-solid fa-arrow-right"></i> </a>
        </p><br/><br/><br/>
    </div>
    
    <div class="div5">
    <div class="img">
    <img src={image1} alt=""/>
</div>
    <h1>
       DevOps Engineering
    </h1><br/>
    <p class="p">
        Devops integrates and automates the work of software development and IT operations...
    </p><br/>
    <p class="read">
        <a href="data analytics">READ MORE <i class="fa-solid fa-arrow-right"></i> </a>
    </p><br/><br/><br/>
</div>


<div class="div5">
    <div class="img">
<img src={image} alt=""/>
</div>
    <h1>
        Software Development
    </h1><br/>
    <p class="p">
        Software development is the process of designing, creating, testing, and maintaining...
    </p><br/>
    <p class="read">
        <a href="data analytics">READ MORE <i class="fa-solid fa-arrow-right"></i> </a>
    </p><br/><br/><br/>
</div>



{/* <!-- secondbox --> */}
<div class="secondbox">
    <div class="div5">
        <div class="img">
         <img src={image2} alt=""/>
        </div>
     <h1>
        Software Development
     </h1><br/>
     <p class="p">
        Software development is the process of designing, creating, testing, and maintaining...
     </p><br/>
            <p class="read">
        <a href="data analytics">READ MORE <i class="fa-solid fa-arrow-right"></i> </a>
     </p>
     <br/><br/><br/>
    </div>
   
    <div class="div5">
    <div class="img">
        <img src={image3} alt=""/>
    </div>
    <h1>
        Software Development
    </h1><br/>
    <p class="p">
        Software development is the process of designing, creating, testing, and maintaining...
    </p><br/>
    <p class="read">
        <a href="data analytics">READ MORE <i class="fa-solid fa-arrow-right"></i> </a>
    </p><br/><br/><br/>
    </div>

    <div class="div5">
    <div class="img">
        <img src={image1}alt=""/>
    </div>
    <h1>
        Software Development
    </h1><br/>
    <p class="p">
        Software development is the process of designing, creating, testing, and maintaining...
    </p><br/>
    <p class="read">
        <a href="data analytics">READ MORE <i class="fa-solid fa-arrow-right"></i> </a>
    </p><br/><br/><br/>
</div>



</div>

  </>
    
  )
}

export default Services