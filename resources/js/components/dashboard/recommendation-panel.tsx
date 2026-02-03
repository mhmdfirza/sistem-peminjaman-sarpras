import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { SmartRecommendation } from '@/lib/mock-analytics-data';
import { AlertTriangle, Clock, Info, Package } from 'lucide-react';

interface RecommendationPanelProps {
    recommendations: SmartRecommendation[];
}

export function RecommendationPanel({ recommendations }: RecommendationPanelProps) {
    const getIcon = (iconName: string) => {
        const icons = {
            AlertTriangle: AlertTriangle,
            Info: Info,
            Package: Package,
            Clock: Clock,
        };
        const IconComponent = icons[iconName as keyof typeof icons] || Info;
        return IconComponent;
    };

    const getIconColor = (type: string) => {
        switch (type) {
            case 'warning':
                return 'text-yellow-600';
            case 'alert':
                return 'text-red-600';
            case 'info':
                return 'text-blue-600';
            default:
                return 'text-gray-600';
        }
    };

    const getIconBgColor = (type: string) => {
        switch (type) {
            case 'warning':
                return 'bg-yellow-100';
            case 'alert':
                return 'bg-red-100';
            case 'info':
                return 'bg-blue-100';
            default:
                return 'bg-gray-100';
        }
    };

    const getActionBadgeColor = (action: string) => {
        switch (action) {
            case 'Maintenance':
                return 'bg-orange-100 text-orange-700 hover:bg-orange-100';
            case 'Procurement':
                return 'bg-purple-100 text-purple-700 hover:bg-purple-100';
            case 'Monitoring':
                return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
            case 'Planning':
                return 'bg-green-100 text-green-700 hover:bg-green-100';
            default:
                return '';
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Rekomendasi Smart System</CardTitle>
                <CardDescription>
                    Rule-based insights untuk optimasi pengelolaan aset
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {recommendations.map((rec) => {
                        const Icon = getIcon(rec.icon);
                        return (
                            <div
                                key={rec.id}
                                className="flex items-start gap-4 rounded-lg border border-slate-200 bg-slate-50/50 p-4 transition-all hover:bg-slate-50 hover:shadow-sm"
                            >
                                <div
                                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${getIconBgColor(rec.type)}`}
                                >
                                    <Icon className={`h-5 w-5 ${getIconColor(rec.type)}`} />
                                </div>
                                <div className="flex-1 space-y-2">
                                    <p className="text-sm leading-relaxed text-slate-700">
                                        {rec.message}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <Badge className={getActionBadgeColor(rec.action)}>
                                            {rec.action}
                                        </Badge>
                                        {rec.priority === 'high' && (
                                            <span className="text-xs font-medium text-red-600">
                                                Prioritas Tinggi
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
