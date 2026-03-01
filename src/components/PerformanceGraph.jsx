import React from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export function PerformanceGraph({ data }) {
    if (!data || data.length === 0) return null;

    return (
        <div className="w-full h-48 mt-8 mb-6 bg-black/20 rounded-xl p-4 border border-white/5 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorWpm" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#64748b" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis
                        dataKey="second"
                        stroke="rgba(255,255,255,0.2)"
                        tick={{ fontSize: 10, fill: "rgba(255,255,255,0.4)" }}
                        tickFormatter={(value) => `${value}s`}
                    />
                    <YAxis
                        yAxisId="wpm"
                        stroke="rgba(255,255,255,0.2)"
                        tick={{ fontSize: 10, fill: "rgba(255,255,255,0.4)" }}
                    />
                    {/* Hide accuracy axis by default to keep it clean, but map data to it */}
                    <YAxis
                        yAxisId="acc"
                        hide
                        domain={[0, 100]}
                    />

                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(9, 9, 11, 0.9)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                        }}
                        itemStyle={{ fontSize: 12, fontWeight: 500 }}
                        labelStyle={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}
                    />

                    {/* Accuracy area stays in background */}
                    <Area
                        yAxisId="acc"
                        type="monotone"
                        dataKey="accuracy"
                        stroke="#64748b"
                        strokeWidth={1}
                        fillOpacity={1}
                        fill="url(#colorAcc)"
                        name="Accuracy (%)"
                    />

                    {/* WPM area is primary focus */}
                    <Area
                        yAxisId="wpm"
                        type="monotone"
                        dataKey="wpm"
                        stroke="#a855f7"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorWpm)"
                        name="WPM"
                        activeDot={{ r: 5, fill: "#a855f7", stroke: "white", strokeWidth: 1 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
