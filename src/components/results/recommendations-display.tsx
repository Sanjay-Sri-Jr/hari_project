'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase } from 'lucide-react';
import type { RecommendJobRolesAndToolsOutput } from '@/ai/flows/recommend-job-roles-and-tools';

interface RecommendationsDisplayProps {
  roles: RecommendJobRolesAndToolsOutput['recommendedJobRoles'];
}

export default function RecommendationsDisplay({
  roles,
}: RecommendationsDisplayProps) {
  const getMatchColor = (percentage: number) => {
    if (percentage > 85) return 'bg-green-100 text-green-800';
    if (percentage > 70) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Briefcase className="w-6 h-6" />
            <span>Recommended Job Roles</span>
        </CardTitle>
        <CardDescription>
            Top job roles that match your skills and experience.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[35%]">Role</TableHead>
              <TableHead className="text-center">Match</TableHead>
              <TableHead>Commonly Required Tools</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.length > 0 ? roles.map((role) => (
              <TableRow key={role.roleName}>
                <TableCell className="font-medium">{role.roleName}</TableCell>
                <TableCell className="text-center">
                  <Badge className={`font-mono ${getMatchColor(role.matchPercentage)}`}>
                    {role.matchPercentage}%
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {role.requiredTools.map((tool) => (
                      <Badge key={tool} variant="secondary">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center text-muted-foreground">
                  Could not determine job role recommendations.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
