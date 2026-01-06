import React from "react";

export default function AnalyticsCard({ title, value, change, icon, color }) {
  const isPositive = change.startsWith("+");

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:border-border/80">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-muted-foreground text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">{value}</h3>
          <p
            className={`text-sm mt-2 ${
              isPositive ? "text-green-500" : "text-red-500"
            }`}
          >
            {change} from last month
          </p>
        </div>
        <div
          className={`w-12 h-12 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center text-xl`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
