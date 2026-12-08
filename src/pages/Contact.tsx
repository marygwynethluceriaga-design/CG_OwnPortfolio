function Contact() {
  return (
    <main>
      <h1>Contact</h1>
      <p>Email: marygwynethluceriaga@gmail.com</p>
      <p>GitHub: gwyneth-luceriaga</p>

      <form>
        <label>Name</label>
        <input type="text" />

        <label>Email</label>
        <input type="email" />

        <label>Message</label>
        <textarea rows={4} />

        <button type="button">Submit</button>
      </form>
    </main>
  );
}

export default Contact;