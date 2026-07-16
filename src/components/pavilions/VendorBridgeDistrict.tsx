"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Network, Plus, CheckCircle, Clock, AlertCircle } from "lucide-react";

interface PurchaseOrder {
  id: string;
  vendor: string;
  item: string;
  quantity: number;
  status: "APPROVED" | "PENDING" | "REJECTED";
}

export default function VendorBridgeDistrict({ onBack }: { onBack: () => void }) {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    { id: "PO-301", vendor: "Apex Manufacturing", item: "Custom Enclosures", quantity: 500, status: "APPROVED" },
    { id: "PO-302", vendor: "ByteCorp Logistics", item: "Jetson Nano Boards", quantity: 120, status: "PENDING" },
    { id: "PO-303", vendor: "SteelForge Industries", item: "Aluminum Rails", quantity: 850, status: "PENDING" }
  ]);

  const toggleStatus = (id: string) => {
    setPurchaseOrders((prev) =>
      prev.map((po) => {
        if (po.id === id) {
          const nextStatus = po.status === "PENDING" ? "APPROVED" : "PENDING";
          return { ...po, status: nextStatus };
        }
        return po;
      })
    );
  };

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-[#FAF9F5] text-text-dark font-sans flex flex-col justify-between">
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Station Terminal
        </button>
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          RIDE VEHICLE // VENDORBRIDGE DISTRICT OFFICE
        </span>
      </div>

      {/* Main ERP Dashboard Mockup */}
      <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-5 gap-8 z-10 items-stretch">
        
        {/* Purchase Orders Table Panel */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-white border border-border-stone shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-border-stone/40 pb-4">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-warm-gold" />
                <span className="text-xs font-mono text-text-dark uppercase tracking-wider font-bold">Purchase Order Ledger</span>
              </div>
              <button className="px-3 py-1 border border-border-stone hover:border-royal-blue text-[10px] font-mono rounded-lg flex items-center gap-1 cursor-pointer">
                <Plus className="w-3 h-3" /> NEW ORDER
              </button>
            </div>

            {/* PO List */}
            <div className="space-y-3 py-2">
              {purchaseOrders.map((po) => (
                <div
                  key={po.id}
                  className="p-4 rounded-xl bg-stone-cream/45 border border-border-stone flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-text-dark">{po.id}</span>
                      <span className="text-[10px] text-text-muted">({po.vendor})</span>
                    </div>
                    <div className="text-text-muted">
                      {po.item} &bull; Qty: {po.quantity}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-semibold flex items-center gap-1 ${
                      po.status === "APPROVED" 
                        ? "bg-soft-emerald/10 text-soft-emerald" 
                        : "bg-amber-500/10 text-warm-gold"
                    }`}>
                      {po.status === "APPROVED" ? (
                        <>
                          <CheckCircle className="w-3 h-3" /> APPROVED
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3 animate-pulse" /> PENDING
                        </>
                      )}
                    </span>

                    {po.status === "PENDING" && (
                      <button
                        onClick={() => toggleStatus(po.id)}
                        className="px-3 py-1 bg-royal-blue hover:bg-royal-blue/90 text-white font-mono text-[10px] rounded-lg cursor-pointer"
                      >
                        Approve PO
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-text-muted border-t border-border-stone/40 pt-4 mt-4">
            <span>TOTAL TRANSACTIONS: {purchaseOrders.length}</span>
            <span>OPTIMISTIC CONCURRENCY: ACTIVE</span>
          </div>
        </div>

        {/* Dashboard Performance Metrics Panel */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-border-stone shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2 pb-4 border-b border-border-stone/40">
              <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">// DISTRICT ANALYTICS</span>
              <h3 className="text-2xl font-serif text-text-dark font-bold">VendorBridge</h3>
              <p className="text-xs text-text-muted">Enterprise Resource Logistics Portals</p>
            </div>

            {/* Performance Graphs Mock */}
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-text-muted">
                  <span>FULFILLMENT RATE</span>
                  <span className="font-bold text-text-dark">98.2%</span>
                </div>
                <div className="w-full h-2 bg-stone-cream rounded-full overflow-hidden">
                  <div className="h-full bg-soft-emerald rounded-full" style={{ width: "98.2%" }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-text-muted">
                  <span>DISPATCH LATENCY</span>
                  <span className="font-bold text-text-dark">2.4 Days</span>
                </div>
                <div className="w-full h-2 bg-stone-cream rounded-full overflow-hidden">
                  <div className="h-full bg-royal-blue rounded-full" style={{ width: "75%" }} />
                </div>
              </div>

              <div className="p-4 bg-stone-cream rounded-xl border border-border-stone flex gap-3 text-xs text-text-muted">
                <AlertCircle className="w-5 h-5 text-warm-gold flex-shrink-0" />
                <p className="leading-relaxed">
                  Optimistic Concurrency Control handles parallel vendor modifications dynamically. Ledger updates verify transaction hashes to ensure zero sync lag.
                </p>
              </div>
            </div>
          </div>

          <div className="text-[9px] font-mono text-text-muted border-t border-border-stone/40 pt-4 text-center">
            DISTRICT ERP SYSTEM MOCKUP
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        VendorBridge Expedition // Enterprise analytics dashboard.
      </div>
    </div>
  );
}
