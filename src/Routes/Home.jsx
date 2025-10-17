import image from '../assets/data images.jpg'
import image1 from '../assets/devops.jpg'
import image2 from '../assets/mutiu.jpeg.jpg'
import image3 from '../assets/webdev image.jpg'



const Home = () => {
  return (
    <>
    <div class="main2">
    <div class="BECOME">

<p class="p1">BECOME A HIGHLY-PAID IT PROFESSIONAL</p>
<h1 class="Get">
    Get Your Dream Job
</h1>
<p id="our"><b>Our Tech skills is begginner-friendly practical and project-based with excellent support. It is designed to give you the knowledge and hands-on experience you need to succeed in Nigeria and abroad. </b> </p>


    </div>

<div class="button">
    <button class="content">
        <a href="">view courses<i class="fa-solid fa-arrow-right"></i></a>
        
    </button>
    <button class="content" id="content"> 
        <a href="">register<i class="fa-solid fa-arrow-right"></i></a>
    </button>
</div>
</div>

{/* <!-- marquee --> */}
<marquee behavior="script" direction="left" class="list">
    <div class="list1">
        <span>*Software Engineer</span> 
        <span>*Data Analytics</span> 
        <span>*Data Science</span>
        <span> *Digital Marketing</span> 
        <span>*UI/UX Design</span> 
        <span>*DeVops</span> 
        <span>*Artificial Intelligence</span> 
        <span>*Web Development</span>
    </div>
</marquee>
 
<div class="ptag"><br/><br/><br/>
     <p id="p">
        <b> AVAILABLE COURSES</b>
    </p>
    <h1>In-demand Tech Skills</h1>

    <br/><br/>
    <p class="p">Professionals with a wealth of industry experience teach our courses. Our approach is beginner-friendly, practical and project-based to make you job-ready.</p><br/><br/><br/>

   </div>
  
   <div class="flexbox"> 
    <div class="div5"><br/>
     <div class="img"><img src={image1} alt=""/>
     </div>
    <h1>
        Data Analytics
    </h1><br/>
    <p class="p">
        Data analytics is the collection, transformation, and organization of data in...
    </p><br/>
    <p class="read">
        <a href="data analytics">READ MORE <i class="fa-solid fa-arrow-right"></i> </a>
    </p><br/><br/><br/>
 </div>

{/* <!-- flexbox --> */}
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
    </p><br/><br/><br/>
</div>

</div>

{/* <!-- secondbox --> */}
<div class="secondbox">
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
     </p>
     <br/><br/><br/>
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



</div>
<div>
     <footer>
            
            All rights reserverd, Tech365 inc @2025
        
    </footer>
    

</div>



    </>
  )
}

export default Home