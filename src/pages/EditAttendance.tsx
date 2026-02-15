import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Edit, Search, Save, AlertCircle } from 'lucide-react';
import { students } from '@/data/dummyData';
import { toast } from 'sonner';

export default function EditAttendance() {
  const [rollNo, setRollNo] = useState('');
  const [date, setDate] = useState('');
  const [period, setPeriod] = useState('');
  const [isPresent, setIsPresent] = useState(true);
  const [reason, setReason] = useState('');
  const [searchResult, setSearchResult] = useState<typeof students[0] | null>(null);

  const handleSearch = () => {
    const found = students.find((s) => s.rollNo === rollNo);
    if (found) {
      setSearchResult(found);
      toast.success('Record found');
    } else {
      setSearchResult(null);
      toast.error('No record found for this roll number');
    }
  };

  const handleSave = () => {
    if (!rollNo || !date || !period) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Attendance record updated successfully!');
    setReason('');
  };

  return (
    <div className="animate-slide-in">
      <Breadcrumbs />

      <div className="page-header">
        <h1 className="page-title flex items-center gap-3">
          <Edit className="w-8 h-8 text-primary" />
          Edit Attendance
        </h1>
        <p className="page-subtitle">Modify attendance records (VP Only)</p>
      </div>

      {/* Info Banner */}
      <Card className="mb-6 shadow-card border-0 border-l-4 border-l-warning bg-warning/5">
        <CardContent className="py-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-warning" />
            <div>
              <p className="font-semibold text-warning-foreground">Admin Privilege Required</p>
              <p className="text-sm text-muted-foreground">
                Only Vice Principal can edit attendance records. All changes are logged.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Search & Filter */}
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg font-display">Search Record</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="rollNo">Roll Number *</Label>
              <div className="flex gap-2">
                <Input
                  id="rollNo"
                  placeholder="e.g., 21CS101"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
                <Button onClick={handleSearch} variant="secondary">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="period">Period *</Label>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Period 1</SelectItem>
                  <SelectItem value="2">Period 2</SelectItem>
                  <SelectItem value="3">Period 3</SelectItem>
                  <SelectItem value="4">Period 4</SelectItem>
                  <SelectItem value="5">Period 5</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {searchResult && (
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Student Found</p>
                <p className="font-semibold">{searchResult.name}</p>
                <p className="text-sm text-muted-foreground">{searchResult.department}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Edit Form */}
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-lg font-display">Modify Record</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium">Attendance Status</p>
                <p className="text-sm text-muted-foreground">
                  Toggle between Present and Absent
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium ${!isPresent ? 'text-destructive' : 'text-muted-foreground'}`}>
                  Absent
                </span>
                <Switch
                  checked={isPresent}
                  onCheckedChange={setIsPresent}
                />
                <span className={`text-sm font-medium ${isPresent ? 'text-success' : 'text-muted-foreground'}`}>
                  Present
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Change *</Label>
              <Textarea
                id="reason"
                placeholder="Enter reason for modifying attendance..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={4}
              />
            </div>

            <Button
              onClick={handleSave}
              className="w-full gradient-primary hover:opacity-90"
              size="lg"
            >
              <Save className="w-5 h-5 mr-2" />
              Save Changes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
