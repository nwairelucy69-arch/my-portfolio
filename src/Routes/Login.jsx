import React from 'react'

const Login = () => {
  return (
    <div>
         
         <div className="ready-div">
    <h1 className="register"> Tech365 Registration Form</h1><br/>
<p className="ready">Ready to equip yourself with in-demand tech skills that will make you globally relevant </p>
<br/><br/>
<p className ready> Our beginner-friendly, practical and project-based training is designed to make you job-ready.</p>
<br/>

    <h4>Fill out the form below to get started
    </h4>

<br/>
<br/>
<br/>

</div>
    <div className="registerdiv">
        <div className="form1">
            <form className="chick">
                <div><input type="text" placeholder=" First Name *" required/><br/> <br/></div>
                <input type="text" placeholder="Last Name *"required/><br/> <br/>
                <input type="text" placeholder="Emai Address *"required/><br/> <br/>
                <input type="text" placeholder=" Phone Number *" required/><br/> <br/>
                <input type="text" placeholder=" Location *" required/><br/> <br/>  
               </form>         
           </div>
           </div>
 
           <div className="selectdiv">
            
            
             <h3 className="h3">Select Courses *</h3>
           <div className="radioinput">
             <form >
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="d"/> Data Science</label><br/>
        
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="b"/> Cyber Security</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="c"/> Devops</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="d"/> Data Analytics</label><br/>
        
              <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="e"/>  UI/UX Design</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="f"/> Website Design</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="g"/> Frontend</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="h"/> Backend</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="i"/> Software Engenering</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="j"/> Data Science</label><br/>
            </form>
           
            </div>
           </div><br/>
                
          <div>
            <h3 className="h3">Current Status *</h3>
            <div className="radioinput2">
                
             <form >
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="d"/> Looking for a job</label><br/>
        
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="b"/> student</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="c"/> Working Fulltime</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="d"/> Changing Career</label><br/>
        
              <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="e"/> Self Development/Further Study</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="f"/> Freelance and Self Employed</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="g"/> Frontend</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="h"/> Backend</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="i"/> Software Engenering</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="j"/> Data Science</label><br/>
            </form>

           
           </div><br/>
          </div>
           <div>
            
          <h3 className="h3">Preferred Time *</h3>
            <div className="radioinput2">
                
             <form >
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="d"/> Looking for a job</label><br/>
        
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="b"/> student</label><br/>
        
            </form>

           
           </div><br/>
           </div>
           
          <div>
            <h3 className="h3">How did you hear about us *</h3>
            <div className="radioinput2">
                
             <form >
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="d"/> Google</label><br/>
        
               <label>
                <input type="radio" placeholder="Data Science" name="colour" value="b"/> Fcaebook</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="c"/> Instagram</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="d"/>Friends/Family/Company</label><br/>
        
              <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="e"/> Linkedin</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="f"/> Youtube</label><br/>
        
               <label for="">
                <input type="radio" placeholder="Data Science" name="colour" value="g"/> x (Twitter)</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="h"/> Whatsapp</label><br/>
        
              <label for="">
                 <input type="radio" placeholder="Data Science" name="colour" value="i"/> Others</label><br/>
        
              
            </form>

           
           </div>

          </div>
    
           </div>

   
  )
}

export default Login