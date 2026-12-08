import { useState } from "react";

function Showcase() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Web Dev" | "UI & Thrift">("All");

  const highlights = [
    {
      title: "PC318 Database Web App",
      category: "Web Dev" as const,
      role: "React, TypeScript & Supabase",
      summary: "Built a full-stack student and database-backed web application with clean CRUD flows and structured state management.",
      badge: "Academic Build",
    },
    {
      title: "GEC Ukay Atelier UI",
      category: "UI & Thrift" as const,
      role: "Sketch, Wireframe & High-Fi Mockup",
      summary: "Designed a multi-fidelity buyer and seller experience for curated thrift pieces with intuitive browsing and clear hierarchy.",
      badge: "UX / UI",
    },
    {
      title: "CG's Thrift & Drip",
      category: "UI & Thrift" as const,
      role: "Curated Apparel & Brand Styling",
      summary: "Curating and styling handpicked thrift finds with a bold, consistent visual identity and clear catalog presentation.",
      badge: "Brand & Styling",
    },
    {
      title: "Usability & HCI Prototypes",
      category: "Web Dev" as const,
      role: "Nielsen Heuristics & Prototyping",
      summary: "Tested interactive interfaces and login flows using usability heuristics to improve feedback, clarity, and user confidence.",
      badge: "HCI",
    },
  ];

  const filteredItems =
    selectedCategory === "All"
      ? highlights
      : highlights.filter((item) => item.category === selectedCategory);

  return (
    <section className="pink-page">
      <div className="pink-container">
        <span className="pink-pill">Featured Highlights</span>
        <h1 className="pink-title">Craft, Code & Creative Direction</h1>
        <p className="pink-subtitle">
          A curated look at the coursework, interface work, and creative projects shaping my journey as a BSIT student at CTU Danao.
        </p>

        <div className="filter-row" role="group" aria-label="Filter highlights">
          {(["All", "Web Dev", "UI & Thrift"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedCategory(tab)}
              className={`filter-btn ${selectedCategory === tab ? "is-active" : ""}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="pink-grid">
          {filteredItems.map((item) => (
            <article key={item.title} className="pink-card">
              <div className="pink-card-top">
                <span className="pink-badge">{item.badge}</span>
                <span className="pink-role">{item.role}</span>
              </div>
              <h2 className="pink-card-title">{item.title}</h2>
              <p className="pink-card-text">{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Showcase;