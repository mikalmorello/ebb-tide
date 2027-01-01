import React from "react";
import "./footer.scss";


// FOOTER
function Footer(){
	
	// Footer View
  return(
    <footer className="footer">
      <div className="footer_content">
				<div className="footer_content-top">A Simple</div>
				<div className="footer_content-middle">High Tide /\ low tide</div>
				<div className="footer_content-bottom">App</div>
				<button type="button" className="footer_contact" data-contact-open>Contact</button>
	    </div>
      <contact-form popup="" site="Ebb Tide" form-id="mdezjbzj"></contact-form>
    </footer>
  )
	
}

export default Footer;