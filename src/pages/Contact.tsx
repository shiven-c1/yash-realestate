const Contact = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="text-muted-foreground mb-6">Reach out to discuss your property needs.</p>
        <div className="max-w-md">
          {/* placeholder contact form */}
          <div className="mb-4"><input className="w-full p-3 border rounded" placeholder="Name" /></div>
          <div className="mb-4"><input className="w-full p-3 border rounded" placeholder="Email" /></div>
          <div className="mb-4"><textarea className="w-full p-3 border rounded" placeholder="Message" rows={4} /></div>
          <button className="px-4 py-2 bg-accent text-white rounded">Send</button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
