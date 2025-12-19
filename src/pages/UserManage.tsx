import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import { AssignTaskModal } from "@/components/users/AssignTaskModal";
import { AddUserDialog } from "@/components/users/AddUserDialog";
import { UserDetailDialog } from "@/components/users/UserDetailDialog"

import { 
  MoreHorizontal, UserPlus, Loader2, Plus, Search, 
  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, 
  UserCog, Trash2, 
  User
} from "lucide-react";
import { toast } from "sonner";

import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog"; // <--- Import Alert Dialog

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

export default function UserManagementPage() {
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  //quản lý các modal
  const [selectedUser, setSelectedUser] = useState<any>(null); //ngdung đang được chọn
  const [modalType, setModalType] = useState<"TASK" | "DETAIL" | "DELETE" | null>(null);

  //lấy dữ liệu
  const { data: users, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: userService.getUsers,
  });

  //xl xóa
  const confirmDelete = () => {
    toast.success("Đã xóa nhân viên", { 
        description: `Tài khoản ${selectedUser?.fullName} đã bị xóa vĩnh viễn.` 
    });
    setModalType(null);
    setSelectedUser(null);
  };

  const filteredUsers = users?.filter((user: any) => 
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())) || [];
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const handleSelectAll = (checked: boolean) => {
    if (checked) { setSelectedRows(currentData.map((u: any) => u.id)); } 
    else { setSelectedRows([]); }
  };
  const handleSelectOne = (id: string) => {
    setSelectedRows((prev) => prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]);
  };

  if (isLoading) return <div className="flex h-screen items-center justify-center bg-background"><Loader2 className="animate-spin text-primary h-8 w-8" /></div>;
  if (isError) return <div className="p-10 text-destructive text-center">Lỗi kết nối API!</div>;

  return (
    <div className="p-6 md:p-8 space-y-6 container mx-auto max-w-7xl min-h-screen bg-background text-foreground">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
           <h2 className="text-3xl font-bold tracking-tight">Nhân sự</h2>
           <p className="text-muted-foreground mt-1">Hệ thống quản lý {users?.length || 0} thành viên.</p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Tìm kiếm..." className="pl-9 bg-background"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}/>
          </div>
          <Button size="icon" className="shrink-0" title="Thêm mới" onClick={() => setIsAddUserOpen(true)}>
            <Plus className="h-5 w-5"/> 
          </Button>
        </div>
      </div>
      <Card className="shadow-sm border-border bg-card">
        <CardHeader className="px-6 py-4 border-b border-border">
            <CardTitle className="text-base font-semibold">Danh sách thành viên</CardTitle>
            <CardDescription>Quản lý quyền truy cập và phân công.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[50px] pl-6"><Checkbox checked={currentData.length > 0 && selectedRows.length === currentData.length} onCheckedChange={handleSelectAll}/></TableHead>
                <TableHead className="w-[100px] font-mono text-xs uppercase">ID</TableHead>
                <TableHead>Thành viên</TableHead>
                <TableHead>Vai trò</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right pr-6">Tác vụ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.map((user: any) => (
                <TableRow key={user.id} className="hover:bg-muted/50">
                  <TableCell className="pl-6"><Checkbox checked={selectedRows.includes(user.id)} onCheckedChange={() => handleSelectOne(user.id)}/></TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">#{user.id.substring(0, 4)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-border"><AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} /><AvatarFallback>NV</AvatarFallback></Avatar>
                      <div className="flex flex-col"><span className="font-medium text-sm">{user.fullName}</span><span className="text-xs text-muted-foreground">{user.email}</span></div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={user.role === "ADMIN" ? "text-red-600 bg-red-50 dark:bg-red-900/20" : "text-blue-600 bg-blue-50 dark:bg-blue-900/20"}>
                      {user.role || "MEMBER"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                     <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${user.status === "active" ? "bg-green-500" : "bg-zinc-400"}`} />
                      <span className="text-sm capitalize text-muted-foreground">{user.status || "active"}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>Tùy chọn</DropdownMenuLabel>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem onClick={() => { setSelectedUser(user); setModalType("TASK"); }}>
                          <UserPlus className="mr-2 h-4 w-4 text-blue-500" /> Gán công việc
                        </DropdownMenuItem>

                        <DropdownMenuItem onClick={() => { setSelectedUser(user); setModalType("DETAIL"); }}>
                            <UserCog className="mr-2 h-4 w-4 text-orange-500" /> Chi tiết & Phân quyền
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        
                        <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => { setSelectedUser(user); setModalType("DELETE"); }}>
                           <Trash2 className="mr-2 h-4 w-4" /> Xóa tài khoản
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/20">
             <div className="text-xs text-muted-foreground">Trang {currentPage} / {totalPages}</div>
             <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1}><ChevronLeft className="h-4 w-4"/></Button>
                <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages}><ChevronRight className="h-4 w-4"/></Button>
             </div>
        </CardFooter>
      </Card>
      <AddUserDialog isOpen={isAddUserOpen} onClose={() => setIsAddUserOpen(false)} />
      <AssignTaskModal 
        user={selectedUser} isOpen={modalType === "TASK"} 
        onClose={() => { setModalType(null); setSelectedUser(null); }} />
      <UserDetailDialog 
        user={selectedUser} isOpen={modalType === "DETAIL"}
        onClose={() => { setModalType(null); setSelectedUser(null); }}/>

      <AlertDialog open={modalType === "DELETE"} onOpenChange={() => { setModalType(null); setSelectedUser(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc chắn muốn xóa?</AlertDialogTitle>
            <AlertDialogDescription>
              Hành động này sẽ xóa vĩnh viễn tài khoản <span className="font-bold text-foreground">{selectedUser?.fullName}</span> khỏi hệ thống. Dữ liệu công việc liên quan có thể bị ảnh hưởng.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy bỏ</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Xóa ngay
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}