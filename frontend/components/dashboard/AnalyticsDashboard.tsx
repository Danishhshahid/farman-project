'use client';

import { useMemo } from 'react';
import { Card } from '@/components/ui/Card';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import { Task } from '@/lib/api/types';

interface AnalyticsDashboardProps {
    tasks: Task[];
}

export function AnalyticsDashboard({ tasks }: AnalyticsDashboardProps) {
    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter((t) => t.is_completed).length;
        const pending = total - completed;

        // Group by creation date (last 7 days)
        const last7Days = [...Array(7)].map((_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            return d.toISOString().split('T')[0];
        }).reverse();

        const weeklyData = last7Days.map(date => {
            const dayTasks = tasks.filter(t => t.created_at.startsWith(date));
            return {
                name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
                completed: dayTasks.filter(t => t.is_completed).length,
                created: dayTasks.length
            };
        });

        return {
            total,
            completed,
            pending,
            completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
            pieData: [
                { name: 'Completed', value: completed },
                { name: 'Pending', value: pending },
            ],
            weeklyData
        };
    }, [tasks]);

    const COLORS = ['#c77802', '#1F2937'];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Progress Overview */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-100 mb-4">Task Overview</h3>
                <div className="flex items-center justify-between">
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-400">Total Tasks</p>
                            <p className="text-2xl font-bold text-white">{stats.total}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Completion Rate</p>
                            <p className="text-2xl font-bold text-cyan-400">{stats.completionRate}%</p>
                        </div>
                    </div>
                    <div className="h-[150px] w-[150px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={stats.pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={40}
                                    outerRadius={60}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {stats.pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#020817', borderColor: '#1F2937', color: '#F8FAFC' }}
                                    itemStyle={{ color: '#F8FAFC' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </Card>

            {/* Weekly Activity */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-100 mb-4">Weekly Activity</h3>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats.weeklyData}>
                            <XAxis
                                dataKey="name"
                                stroke="#4b5563"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#020817', borderColor: '#1F2937', color: '#F8FAFC' }}
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            />
                            <Bar dataKey="created" fill="#1F2937" radius={[4, 4, 0, 0]} name="Created" />
                            <Bar dataKey="completed" fill="#05BAD6" radius={[4, 4, 0, 0]} name="Completed" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
}
