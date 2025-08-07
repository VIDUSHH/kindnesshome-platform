import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Heart, Building2, Activity, TrendingUp } from 'lucide-react';

const exampleDonation = {
  date: "2023-01",
  amount: 100,
  organization: "Org A"
};

const UserDashboard = () => {
const [donations, setDonations] = useState([]);
const [totalDonated, setTotalDonated] = useState(0);
const [organizations, setOrganizations] = useState([]);


  useEffect(() => {
    // TODO: Fetch user's donation history from API
    // This is placeholder data
    const mockDonations = [
      { date: '2023-01', amount: 100, organization: 'Education Foundation' },
      { date: '2023-02', amount: 150, organization: 'Healthcare Alliance' },
      { date: '2023-03', amount: 200, organization: 'Clean Water Initiative' },
      { date: '2023-04', amount: 75, organization: 'Education Foundation' },
      { date: '2023-05', amount: 300, organization: 'Emergency Relief Fund' },
      { date: '2023-06', amount: 125, organization: 'Healthcare Alliance' },
    ];
    
    setDonations(mockDonations);
    setTotalDonated(mockDonations.reduce((acc, curr) => acc + curr.amount, 0));
    
    // Get unique organizations
    const uniqueOrgs = [...new Set(mockDonations.map(d => d.organization))];
    setOrganizations(uniqueOrgs);
  }, []);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Heart className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Your Donation Dashboard</h1>
            <p className="text-muted-foreground">Track your giving impact and history</p>
          </div>
        </div>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">${totalDonated}</div>
              <p className="text-xs text-muted-foreground mt-1">Lifetime contributions</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Organizations Helped</CardTitle>
              <Building2 className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{organizations.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Different causes supported</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
              <Activity className="h-4 w-4 text-info" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-info">{donations.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Total donations made</p>
            </CardContent>
          </Card>
        </div>

        {/* Donation History Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Donation History</CardTitle>
            <p className="text-sm text-muted-foreground">Your monthly giving pattern</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={donations}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis 
                    dataKey="date" 
                    className="text-xs fill-muted-foreground"
                  />
                  <YAxis className="text-xs fill-muted-foreground" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--card-foreground))"
                    }}
                  />
                  <Legend />
                  <Bar 
                    dataKey="amount" 
                    fill="hsl(var(--primary))" 
                    radius={[4, 4, 0, 0]}
                    name="Donation Amount ($)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Donations Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Donations</CardTitle>
            <p className="text-sm text-muted-foreground">Your latest contributions</p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Organization</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {donations.map((donation, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {new Date(donation.date + '-01').toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short' 
                      })}
                    </TableCell>
                    <TableCell>{donation.organization}</TableCell>
                    <TableCell className="text-right font-semibold">
                      ${donation.amount}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserDashboard;