import React, { useEffect, useMemo, useState } from "react";

// Single-file React e‑commerce demo with AI chatbot, cart, and mock checkout // TailwindCSS is assumed to be available. No back-end required.

// ---------------------- Mock Data ---------------------- const PRODUCTS = [ { id: 1, name: "Aurora Headphones", price: 129.99, img: "https://images.unsplash.com/photo-1518443895914-6f921f9e1a24?w=1200&auto=format&fit=crop&q=60", tag: "audio" }, { id: 2, name: "Nebula Smartwatch", price: 179.0, img: "https://images.unsplash.com/photo-1519400197429-404ae1a1e184?w=1200&auto=format&fit=crop&q=60", tag: "wearable" }, { id: 3, name: "Stellar Phone Stand", price: 18.0, img: "https://images.unsplash.com/photo-1603575448878-868a20723f5a?w=1200&auto=format&fit=crop&q=60", tag: "accessory" }, { id: 4, name: "Cosmo Bluetooth Speaker", price: 59.99, img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&auto=format&fit=crop&q=60", tag: "audio" }, { id: 5, name: "Quasar Laptop Sleeve", price: 29.99, img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200&auto=format&fit=crop&q=60", tag: "accessory" }, { id: 6, name: "Orbit USB‑C Hub", price: 39.99, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&auto=format&fit=crop&q=60", tag: "accessory" }, ];

// ---------------------- Utils ---------------------- const currency = (n) => new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);

// ---------------------- Components ---------------------- function Badge({ children }) { return <span className="inline-flex items-center rounded-2xl border px-3 py-1 text-xs font-medium shadow-sm">{children}</span>; }

function Button({ children, className = "", onClick, type = "button" }) { return ( <button type={type} onClick={onClick} className={"rounded-2xl px-4 py-2 font-semibold shadow-sm border hover:shadow-md active:scale-[.98] transition " + className} > {children} </button> ); }

function IconCart(props) { return ( <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={props.className || "w-6 h-6"}> <path d="M3 3h1.5l1.6 9.59A3 3 0 0 0 9.06 15H18a3 3 0 0 0 2.96-2.53L22 6H6" strokeWidth="0" /> <circle cx="9" cy="20" r="1.75" /> <circle cx="18" cy="20" r="1.75" /> </svg> ); }

function IconChat(props) { return ( <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={props.className || "w-6 h-6"}> <path d="M4 4h16v10H7l-3 3V4z" /> </svg> ); }

function Nav({ page, setPage, openCart, cartCount }) { const tabs = ["Home", "Products", "Services", "About", "News", "Events"]; return ( <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b"> <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between"> <div className="flex items-center gap-2"> <div className="h-9 w-9 grid place-content-center rounded-2xl bg-black text-white font-bold">AI</div> <div className="text-xl font-extrabold tracking-tight">Aistore</div> </div> <nav className="hidden md:flex items-center gap-2"> {tabs.map((t) => ( <Button key={t} onClick={() => setPage(t)} className={"bg-white " + (page === t ? "border-black" : "border-transparent")}>{t}</Button> ))} <Button onClick={openCart} className="relative bg-black text-white border-black"> <IconCart className="w-5 h-5 inline mr-2" /> Cart <span className="absolute -top-2 -right-2 grid h-6 w-6 place-content-center rounded-full bg-white text-black text-xs border"> {cartCount} </span> </Button> </nav> <Button onClick={openCart} className="md:hidden bg-black text-white border-black"> <IconCart /> </Button> </div> </header> ); }

function Hero({ onShop }) { return ( <section className="relative isolate overflow-hidden"> <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 grid md:grid-cols-2 gap-8 items-center"> <div> <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">Shop smart with built‑in <span className="underline decoration-4 decoration-black">AI help</span>.</h1> <p className="mt-4 text-lg text-gray-600">Browse products, ask questions, and check out securely with our mock payment. Perfect starter template for an AI‑powered ecommerce site.</p> <div className="mt-6 flex gap-3"> <Button onClick={onShop} className="bg-black text-white border-black">Buy Now</Button> <Button className="bg-white">Learn More</Button> </div> <div className="mt-6 flex gap-2"> <Badge>Fast Checkout</Badge> <Badge>AI Chatbot</Badge> <Badge>Responsive</Badge> </div> </div> <div className="aspect-video rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 shadow-inner grid place-content-center text-center p-6"> <div className="text-7xl">🛍️</div> <p className="mt-4 text-gray-700">Beautiful UI with TailwindCSS</p> </div> </div> </section> ); }

function Products({ addToCart, filter, setFilter }) { const visible = useMemo(() => PRODUCTS.filter(p => !filter || p.tag === filter), [filter]); const tags = ["all", ...Array.from(new Set(PRODUCTS.map(p => p.tag)))]; return ( <section className="max-w-7xl mx-auto px-4 md:px-6 py-10"> <div className="flex flex-wrap items-center justify-between gap-4"> <h2 className="text-2xl md:text-3xl font-extrabold">Products</h2> <div className="flex items-center gap-2"> {tags.map(t => ( <Button key={t} onClick={() => setFilter(t === "all" ? "" : t)} className={"bg-white " + ((t === "all" && !filter) || filter === t ? "border-black" : "border-transparent")}>{t}</Button> ))} </div> </div> <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"> {visible.map((p) => ( <article key={p.id} className="rounded-2xl border overflow-hidden hover:shadow-md transition group"> <img src={p.img} alt={p.name} className="h-48 w-full object-cover group-hover:scale-[1.02] transition" /> <div className="p-4"> <h3 className="font-semibold text-lg">{p.name}</h3> <p className="text-gray-600">{currency(p.price)}</p> <div className="mt-3 flex gap-2"> <Button onClick={() => addToCart(p)} className="bg-black text-white border-black">Add to Cart</Button> <Button className="bg-white">Buy</Button> </div> </div> </article> ))} </div> </section> ); }

function StaticPage({ title, children }) { return ( <section className="max-w-4xl mx-auto px-4 md:px-6 py-12"> <h2 className="text-3xl font-extrabold tracking-tight">{title}</h2> <div className="prose max-w-none mt-4"> {children} </div> </section> ); }

function CartDrawer({ items, open, setOpen, updateQty, removeItem, checkout }) { const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0); return ( <div className={"fixed inset-0 z-50 " + (open ? "" : "pointer-events-none")}> {/* Backdrop /} <div onClick={() => setOpen(false)} className={"absolute inset-0 bg-black/30 transition " + (open ? "opacity-100" : "opacity-0")}></div> {/ Panel */} <aside className={"absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl p-6 grid grid-rows-[auto,1fr,auto] gap-4 transition-transform " + (open ? "translate-x-0" : "translate-x-full")}> <div className="flex items-center justify-between"> <h3 className="text-xl font-bold">Your Cart</h3> <Button onClick={() => setOpen(false)} className="bg-white">Close</Button> </div> <div className="overflow-y-auto pr-2 space-y-3"> {items.length === 0 && <p className="text-gray-600">Your cart is empty.</p>} {items.map((it) => ( <div key={it.id} className="flex gap-3 border rounded-2xl p-3"> <img src={it.img} alt={it.name} className="w-20 h-20 object-cover rounded-xl" /> <div className="flex-1"> <div className="font-semibold">{it.name}</div> <div className="text-sm text-gray-600">{currency(it.price)}</div> <div className="mt-2 flex items-center gap-2"> <Button onClick={() => updateQty(it.id, Math.max(1, it.qty - 1))} className="bg-white">−</Button> <span className="min-w-[2ch] text-center">{it.qty}</span> <Button onClick={() => updateQty(it.id, it.qty + 1)} className="bg-white">＋</Button> </div> </div> <div className="flex flex-col items-end gap-2"> <div className="font-semibold">{currency(it.price * it.qty)}</div> <Button onClick={() => removeItem(it.id)} className="bg-white">Remove</Button> </div> </div> ))} </div> <div className="border-t pt-4 space-y-3"> <div className="flex items-center justify-between text-lg"> <span>Subtotal</span> <span className="font-bold">{currency(subtotal)}</span> </div> <Button onClick={checkout} className="w-full bg-black text-white border-black disabled:opacity-50" disabled={items.length === 0}>Proceed to Payment</Button> </div> </aside> </div> ); }

function CheckoutModal({ open, onClose, onPay, amount }) { return ( <div className={"fixed inset-0 z-50 " + (open ? "" : "hidden")}> <div className="absolute inset-0 bg-black/40"></div> <div className="absolute inset-0 grid place-content-center p-4"> <form onSubmit={(e) => { e.preventDefault(); onPay(); }} className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl"> <h3 className="text-2xl font-extrabold">Payment</h3> <p className="text-gray-600">This is a <strong>mock checkout</strong> — no real payment is processed.</p> <div className="mt-4 grid gap-3"> <input required placeholder="Full name" className="rounded-2xl border px-4 py-3" /> <input required type="email" placeholder="Email" className="rounded-2xl border px-4 py-3" /> <input required placeholder="Address" className="rounded-2xl border px-4 py-3" /> <input required inputMode="numeric" pattern="[0-9 ]{12,19}" placeholder="Card number" className="rounded-2xl border px-4 py-3" /> <div className="grid grid-cols-2 gap-3"> <input required placeholder="MM/YY" className="rounded-2xl border px-4 py-3" /> <input required placeholder="CVC" className="rounded-2xl border px-4 py-3" /> </div> </div> <div className="mt-6 flex items-center justify-between"> <div className="text-lg">Amount: <span className="font-bold">{currency(amount)}</span></div> <div className="flex gap-2"> <Button onClick={onClose} className="bg-white">Cancel</Button> <Button type="submit" className="bg-black text-white border-black">Pay</Button> </div> </div> </form> </div> </div> ); }

// Very simple on-page AI assistant (mock): // - Answers FAQ-like queries // - Recommends top products for keywords function Chatbot({ onAddToCart }) { const [open, setOpen] = useState(false); const [input, setInput] = useState(""); const [messages, setMessages] = useState([ { role: "bot", text: "Hi! I'm your AI shopping assistant. Ask me about products, orders, or payments." }, ]);

function reply(user) { const text = user.toLowerCase(); let bot = "I can help with products, orders, and checkout. Try: 'recommend audio', 'where is checkout?', or 'track order'.";

if (/(hello|hi|hey)/.test(text)) bot = "Hello! How can I help today?";
if (/recommend/.test(text)) {
  const tag = text.split("recommend")[1]?.trim().split(" ")[0];
  const picks = PRODUCTS.filter(p => (tag && tag !== "" ? p.tag.includes(tag) : true)).slice(0, 3);
  bot = "Here are some picks: " + picks.map(p => `${p.name} (${currency(p.price)})`).join(", ") + ". Add any to cart?";
}
if (/checkout|payment|pay|buy/.test(text)) bot = "Click the Cart button (top right) → Proceed to Payment. It's a mock checkout.";
if (/order|track/.test(text)) bot = "This demo doesn't store orders. In production, connect to your order API.";

setMessages((m) => [...m, { role: "user", text: user }, { role: "bot", text: bot }]);

}

return ( <> {/* Launcher */} <button onClick={() => setOpen(!open)} className="fixed bottom-4 right-4 z-50 rounded-full p-4 shadow-lg border bg-black text-white"> <IconChat className="w-6 h-6" /> </button>

{/* Panel */}
  {open && (
    <div className="fixed bottom-20 right-4 z-50 w-80 max-h-[70vh] grid grid-rows-[auto,1fr,auto] rounded-2xl border bg-white shadow-xl">
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <div className="font-bold">AI Chatbot</div>
        <Button onClick={() => setOpen(false)} className="bg-white">Close</Button>
      </div>
      <div className="overflow-y-auto p-3 space-y-2">
        {messages.map((m, idx) => (
          <div key={idx} className={(m.role === "bot" ? "bg-gray-100" : "bg-black text-white") + " max-w-[85%] rounded-2xl px-3 py-2"}>
            {m.text}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          reply(input.trim());
          setInput("");
        }}
        className="flex items-center gap-2 p-3 border-t"
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me anything…" className="flex-1 rounded-2xl border px-3 py-2" />
        <Button type="submit" className="bg-black text-white border-black">Send</Button>
      </form>
    </div>
  )}
</>

); }

function CommentsSection() { const [comments, setComments] = useState([ { name: "Admin", text: "If you have any questions or other problems, please post them in the comments." }, ]); const [name, setName] = useState(""); const [text, setText] = useState("");

return ( <section className="max-w-4xl mx-auto px-4 md:px-6 py-10"> <h3 className="text-2xl font-extrabold">Comments</h3> <p className="text-gray-600">We'd love to help — share feedback or issues below.</p> <form onSubmit={(e) => { e.preventDefault(); if (!name.trim() || !text.trim()) return; setComments((c) => [...c, { name: name.trim(), text: text.trim() }]); setName(""); setText(""); }} className="mt-4 grid gap-3" > <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="rounded-2xl border px-4 py-3" /> <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment…" className="rounded-2xl border px-4 py-3 min-h-[120px]"></textarea> <div className="flex items-center gap-2"> <Button type="submit" className="bg-black text-white border-black">Post Comment</Button> <Badge>Be respectful</Badge> </div> </form>

<div className="mt-6 space-y-4">
    {comments.map((c, i) => (
      <div key={i} className="rounded-2xl border p-4">
        <div className="font-semibold">{c.name}</div>
        <div className="text-gray-700">{c.text}</div>
      </div>
    ))}
  </div>
</section>

); }

function Footer() { return ( <footer className="border-t mt-10"> <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid md:grid-cols-4 gap-8"> <div> <div className="text-xl font-extrabold">Aistore</div> <p className="text-gray-600 mt-2">AI‑powered ecommerce template. Replace mock checkout with your gateway (Stripe, Razorpay, etc.).</p> </div> <div> <div className="font-semibold">Company</div> <ul className="mt-2 space-y-1 text-gray-700"> <li><a href="#" className="hover:underline">About</a></li> <li><a href="#" className="hover:underline">Careers</a></li> <li><a href="#" className="hover:underline">Contact</a></li> </ul> </div> <div> <div className="font-semibold">Support</div> <ul className="mt-2 space-y-1 text-gray-700"> <li><a href="#" className="hover:underline">Help Center</a></li> <li><a href="#" className="hover:underline">Shipping</a></li> <li><a href="#" className="hover:underline">Returns</a></li> </ul> </div> <div> <div className="font-semibold">Legal</div> <ul className="mt-2 space-y-1 text-gray-700"> <li><a href="#" className="hover:underline">Privacy</a></li> <li><a href="#" className="hover:underline">Terms</a></li> </ul> </div> </div> <div className="text-center text-sm text-gray-500 pb-8">© {new Date().getFullYear()} Aistore. All rights reserved.</div> </footer> ); }

export default function App() { const [page, setPage] = useState("Home"); const [filter, setFilter] = useState(""); const [cartOpen, setCartOpen] = useState(false); const [checkoutOpen, setCheckoutOpen] = useState(false); const [cart, setCart] = useState([]); // {id,name,price,img,qty}

function addToCart(p) { setCart((c) => { const i = c.findIndex((x) => x.id === p.id); if (i >= 0) { const copy = [...c]; copy[i] = { ...copy[i], qty: copy[i].qty + 1 }; return copy; } return [...c, { ...p, qty: 1 }]; }); setCartOpen(true); } function updateQty(id, qty) { setCart((c) => c.map((x) => (x.id === id ? { ...x, qty } : x))); } function removeItem(id) { setCart((c) => c.filter((x) => x.id !== id)); } function openCheckout() { setCheckoutOpen(true); } function handlePaid() { setCheckoutOpen(false); setCart([]); alert("✅ Payment successful (demo). Your order has been placed!"); }

const subtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.qty, 0), [cart]);

useEffect(() => { // Basic keyboard shortcut: press "c" to toggle cart const onKey = (e) => { if (e.key.toLowerCase() === "c") setCartOpen((o) => !o); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);

return ( <div className="min-h-screen grid grid-rows-[auto,1fr,auto] bg-white text-black"> <Nav page={page} setPage={setPage} openCart={() => setCartOpen(true)} cartCount={cart.reduce((a, b) => a + b.qty, 0)} />

{/* Main */}
  <main>
    {page === "Home" && (
      <>
        <Hero onShop={() => setPage("Products")} />
        <Products addToCart={addToCart} filter={filter} setFilter={setFilter} />
        <CommentsSection />
      </>
    )}
    {page === "Products" && <Products addToCart={addToCart} filter={filter} setFilter={setFilter} />}
    {page === "Services" && (
      <StaticPage title="Services">
        <ul>
          <li><strong>AI Shopping Assistant</strong> — Integrate real LLM APIs to answer product questions.</li>
          <li><strong>Custom Storefront</strong> — Tailored themes with fast performance.</li>
          <li><strong>Payments Integration</strong> — Connect Stripe, Razorpay, PayPal, etc.</li>
        </ul>
      </StaticPage>
    )}
    {page === "About" && (
      <StaticPage title="About">
        <p>Aistore is a demo showcasing a modern ecommerce front‑end with an embedded AI chatbot and mock checkout. Replace dummy data with your catalog and wire up real APIs.</p>
      </StaticPage>
    )}
    {page === "News" && (
      <StaticPage title="News">
        <p>Stay tuned for updates. You can plug this page into your CMS or blog feed.</p>
      </StaticPage>
    )}
    {page === "Events" && (
      <StaticPage title="Events">
        <ul>
          <li><strong>Launch Week</strong> — Site goes live with special offers.</li>
          <li><strong>Pop‑up Store</strong> — Try products in person, meet the team.</li>
          <li><strong>Webinar</strong> — Learn how we built this AI shop.</li>
        </ul>
      </StaticPage>
    )}
  </main>

  <Footer />

  {/* Cart + Checkout */}
  <CartDrawer
    items={cart}
    open={cartOpen}
    setOpen={setCartOpen}
    updateQty={updateQty}
    removeItem={removeItem}
    checkout={() => { setCartOpen(false); openCheckout(); }}
  />
  <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} onPay={handlePaid} amount={subtotal} />

  {/* AI Chatbot */}
  <Chatbot />
</div>

); }


