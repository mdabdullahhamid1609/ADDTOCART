import emailjs from "@emailjs/browser";
export const sendemail = ({ totalItems, totalPrice}) => {
   console.log("ENV CHECK", {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
})


    return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    {
      to_email: "abdullahhamid1609@gmail.com",
      total_items: totalItems,
      total_price: totalPrice,
    },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY    
    )
}