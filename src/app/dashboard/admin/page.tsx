"use client";

import Head from "next/head";
import { useState } from "react";
import PlatformOverview from "@/components/layout/PlatformOverview";
import RestaurantDirectory from "@/components/layout/RestaurantDirectory";
import StripeBilling from "@/components/layout/StripeBilling";
import GlobalSettings from "@/components/layout/GlobalSettings";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const renderTab = () => {
    switch (activeTab) {
      case "overview":
        return <PlatformOverview />;
      case "directory":
        return <RestaurantDirectory />;
      case "billing":
        return <StripeBilling />;
      case "settings":
        return <GlobalSettings />;
      default:
        return null;
    }
  };

  const tabs = [
    { key: "overview", label: "Platform Overview" },
    { key: "directory", label: "Restaurant Directory" },
    { key: "billing", label: "Stripe Billing" },
    { key: "settings", label: "Global Settings" },
  ];

  return (
    <>
      <Head>
        <title>Admin Cockpit – RestroPOS</title>
        <meta name="description" content="Manage platform overview, restaurant directory, Stripe billing, and global settings in the RestroPOS admin cockpit." />
        <meta property="og:title" content="Admin Cockpit – RestroPOS" />
        <meta property="og:description" content="Manage platform overview, restaurant directory, Stripe billing, and global settings in the RestroPOS admin cockpit." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-domain.com/dashboard/admin" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Admin Cockpit – RestroPOS" />
        <meta name="twitter:description" content="Manage platform overview, restaurant directory, Stripe billing, and global settings in the RestroPOS admin cockpit." />
        <link rel="canonical" href="https://your-domain.com/dashboard/admin" />
      </Head>
      <div
        style={{
          padding: "24px",
          background: "linear-gradient(135deg, var(--bg-card) 0%, var(--bg-card2) 100%)",
          minHeight: "100vh",
        }}
      >
        <header style={{ marginBottom: "24px", display: "flex", gap: "12px" }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                background: activeTab === tab.key ? "var(--orange)" : "rgba(255,255,255,0.08)",
                color: activeTab === tab.key ? "white" : "var(--text-muted)",
                border: "none",
                cursor: "pointer",
                transition: "background 0.3s, transform 0.2s",
                transform: activeTab === tab.key ? "scale(1.05)" : "scale(1)",
                boxShadow: activeTab === tab.key ? "0 4px 12px rgba(0,0,0,0.2)" : "none",
              }}
            >
              {tab.label}
            </button>
          ))}
        </header>
        <section
          style={{
            backdropFilter: "blur(12px)",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          }}
        >
          {renderTab()}
        </section>
      </div>
    </>
  );
}
