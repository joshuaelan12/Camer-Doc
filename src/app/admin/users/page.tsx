
"use client";

import { useEffect, useState, useTransition } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { UserData } from "@/types";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter, DialogClose,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { approveDoctor, rejectDoctor } from "./actions";
import {
  AreaChart, Cog, Eye, LayoutDashboard, Loader2,
  Users, CreditCard, Newspaper,
} from "lucide-react";
import type { NavItem } from "@/types";

const navItems: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Manage Users", icon: Users, match: "/admin/users" },
  { href: "/admin/payments", label: "Payments", icon: CreditCard, match: "/admin/payments" },
  { href: "/admin/content", label: "Content", icon: Newspaper, match: "/admin/content" },
  { href: "/admin/settings", label: "System Settings", icon: Cog, match: "/admin/settings" },
  { href: "/admin/analytics", label: "Analytics", icon: AreaChart, match: "/admin/analytics" },
];

// ─── ApproveButton ────────────────────────────────────────────────────────────

function ApproveButton({ userId }: { userId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleApprove = () => {
    startTransition(async () => {
      const result = await approveDoctor(userId);
      if (result.success) {
        toast({ title: "Doctor Approved", description: "The doctor's account has been successfully verified." });
      } else {
        toast({ title: "Error", description: result.message || "An unexpected error occurred.", variant: "destructive" });
      }
    });
  };

  return (
    <Button size="sm" onClick={handleApprove} disabled={isPending}>
      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Approve
    </Button>
  );
}

// ─── RejectButton ─────────────────────────────────────────────────────────────

function RejectButton({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleReject = () => {
    if (!reason.trim()) return;
    startTransition(async () => {
      const result = await rejectDoctor(userId, reason);
      if (result.success) {
        toast({ title: "Application Rejected", description: "The doctor's application has been rejected." });
        setOpen(false);
        setReason("");
      } else {
        toast({ title: "Error", description: result.message || "An unexpected error occurred.", variant: "destructive" });
      }
    });
  };

  return (
    <>
      <Button size="sm" variant="destructive" onClick={() => setOpen(true)}>
        Reject
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Doctor Application</DialogTitle>
            <DialogDescription>
              Provide a clear reason. This will be shown to the doctor on their dashboard.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="rejection-reason">Rejection Reason</Label>
            <Textarea
              id="rejection-reason"
              placeholder="e.g., License number could not be verified with the Ordre des Médecins du Cameroun..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
            />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={isPending || !reason.trim()}
            >
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ─── ViewCredentialsButton ────────────────────────────────────────────────────

function ViewCredentialsButton({ user }: { user: UserData }) {
  const [open, setOpen] = useState(false);

  const fields: { label: string; value: string | number | undefined }[] = [
    { label: "Specialization",         value: user.specialization },
    { label: "Medical License #",      value: user.medicalLicenseNumber },
    { label: "Licensing Body",         value: user.licensingBody },
    { label: "License Expiry",         value: user.licenseExpiryDate },
    { label: "Medical School",         value: user.medicalSchool },
    { label: "Degree",                 value: user.degree },
    { label: "Graduation Year",        value: user.graduationYear },
    { label: "Years of Experience",    value: user.yearsOfExperience },
    { label: "Practice City",          value: user.practiceCity },
    { label: "Hospital Affiliation",   value: user.hospitalAffiliation },
    { label: "Consultation Languages", value: user.consultationLanguages?.join(", ") },
    { label: "Consultation Types",     value: user.consultationTypes?.join(", ") },
    { label: "Gender",                 value: user.gender },
    { label: "Phone",                  value: user.phone },
  ];

  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        <Eye className="mr-1.5 h-3.5 w-3.5" />
        Credentials
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Credentials: {user.fullName}</DialogTitle>
            <DialogDescription>{user.email}</DialogDescription>
          </DialogHeader>
          <dl className="space-y-3 text-sm">
            {fields.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-2 gap-2 border-b pb-2 last:border-0">
                <dt className="font-medium text-muted-foreground">{label}</dt>
                <dd className="break-words">{value != null && value !== "" ? String(value) : <span className="text-muted-foreground italic">Not provided</span>}</dd>
              </div>
            ))}
            {user.licenseDocumentUrl && (
              <div className="grid grid-cols-2 gap-2">
                <dt className="font-medium text-muted-foreground">License Document</dt>
                <dd>
                  <a href={user.licenseDocumentUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    View Document
                  </a>
                </dd>
              </div>
            )}
          </dl>
          {user.verificationStatus === 'rejected' && user.rejectionReason && (
            <div className="mt-4 p-3 rounded-md bg-destructive/10 border border-destructive/20">
              <p className="text-xs font-semibold text-destructive">Rejection Reason</p>
              <p className="text-sm mt-1">{user.rejectionReason}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type FilterTab = "all" | "doctors" | "pending";

export default function ManageUsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState<FilterTab>("all");

  useEffect(() => {
    const usersCollection = collection(db, "users");
    const unsubscribe = onSnapshot(usersCollection, (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({ ...doc.data(), uid: doc.id })) as UserData[];
      setUsers(usersData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching users:", error);
      toast({ title: "Error", description: "Failed to fetch users.", variant: "destructive" });
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const pendingCount = users.filter((u) => u.role === 'doctor' && u.verificationStatus === 'pending').length;

  const filteredUsers = users.filter((u) => {
    if (filterTab === "doctors") return u.role === "doctor";
    if (filterTab === "pending") return u.role === "doctor" && u.verificationStatus === "pending";
    return true;
  });

  return (
    <DashboardLayout navItems={navItems} userName="Admin User" userRole="Administrator">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle>User Management</CardTitle>
          <Tabs value={filterTab} onValueChange={(v) => setFilterTab(v as FilterTab)}>
            <TabsList>
              <TabsTrigger value="all">All Users</TabsTrigger>
              <TabsTrigger value="doctors">Doctors</TabsTrigger>
              <TabsTrigger value="pending" className="gap-2">
                Pending
                {pendingCount > 0 && (
                  <Badge variant="destructive" className="h-5 min-w-5 px-1 flex items-center justify-center text-xs">
                    {pendingCount}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">Loading users...</TableCell>
                </TableRow>
              ) : filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">No users found.</TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => (
                  <TableRow key={user.uid}>
                    <TableCell className="font-medium">{user.fullName}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'admin' ? 'destructive' : 'secondary'}>{user.role}</Badge>
                    </TableCell>
                    <TableCell>
                      {user.role === 'doctor' && (
                        <Badge variant={
                          user.verificationStatus === 'approved' ? 'default' :
                          user.verificationStatus === 'pending' ? 'outline' : 'destructive'
                        }>
                          {user.verificationStatus}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {user.role === 'doctor' && <ViewCredentialsButton user={user} />}
                        {user.role === 'doctor' && user.verificationStatus === 'pending' && (
                          <>
                            <ApproveButton userId={user.uid} />
                            <RejectButton userId={user.uid} />
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
