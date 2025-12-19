import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, ShieldCheck, Mail, Phone, MapPin,Briefcase, User, CalendarDays, CheckCircle2, Circle, Clock, MoreVertical, MinusCircle, XCircle, Ban, Hash, AlertTriangle} from "lucide-react";
import {Dialog, DialogContent, DialogFooter,} from "@/components/ui/dialog";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator} from "@/components/ui/dropdown-menu";
import {AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Props {
  user: any;
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_TASKS = [
  { id: 1, title: "Thiết kế giao diện Dashboard", status: "DONE", date: "15/10/2023" },
  { id: 2, title: "Fix lỗi đăng nhập API", status: "IN_PROGRESS", date: "20/10/2023" },
  { id: 3, title: "Họp team chốt yêu cầu dự án", status: "TODO", date: "22/10/2023" },
  { id: 4, title: "Cập nhật tài liệu hướng dẫn", status: "CANCELLED", date: "10/09/2023" },
  { id: 5, title: "Tối ưu hiệu năng Database", status: "IN_PROGRESS", date: "25/10/2023" },
  { id: 6, title: "Viết Unit Test cho module User", status: "TODO", date: "26/10/2023" },
];

export function UserDetailDialog({ user, isOpen, onClose }: Props) {
  const [role, setRole] = useState("MEMBER");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  
  //tb Alert Dialog 
  const [taskAction, setTaskAction] = useState<{ type: 'REVOKE' | 'STOP', taskId: number } | null>(null);

  useEffect(() => {
    if (user) {
        setRole(user.role || "MEMBER");
        setTasks(INITIAL_TASKS);
    }
  }, [user, isOpen]);

  // xử lý task
  const handleRevokeClick = (taskId: number) => setTaskAction({ type: 'REVOKE', taskId });
  const handleStopClick = (taskId: number) => setTaskAction({ type: 'STOP', taskId });

  //sau khi xác nhận
  const confirmTaskAction = () => {
    if (!taskAction) return;

    if (taskAction.type === 'REVOKE') {
        setTasks(prev => prev.filter(t => t.id !== taskAction.taskId)); 
        toast.success("Đã thu hồi công việc", { description: "Công việc đã được gỡ bỏ khỏi danh sách của nhân viên này." });
    } else {
        setTasks(prev => prev.map(t => t.id === taskAction.taskId ? {...t, status: 'CANCELLED'} : t));
        toast.info("Đã ngưng công việc", { description: "Trạng thái công việc đã chuyển sang Đã hủy." });
    }
    setTaskAction(null); //đóng dialog
  };

  const mutation = useMutation({
    mutationFn: async (newRole: string) => {
      return new Promise((resolve) => setTimeout(resolve, 800));
    },
    onSuccess: () => {
      toast.success("Cập nhật phân quyền thành công", { 
        description: `Tài khoản ${user.fullName} đã được chuyển sang quyền ${role === 'ADMIN' ? 'Quản trị viên' : 'Nhân viên'}.` 
      });
      onClose();
    },
    onError: () => toast.error("Lỗi hệ thống")
  });

  const handleSaveRole = () => {
    if (role === user.role) { onClose(); return; }
    mutation.mutate(role);
  }

  const getTaskStatusBadge = (status: string) => {
    switch (status) {
      case "DONE": 
        return <Badge className="bg-green-500 hover:bg-green-600 border-none w-full justify-center text-[10px] sm:text-xs"><CheckCircle2 className="w-3 h-3 mr-1"/> Hoàn thành</Badge>;
      case "IN_PROGRESS": 
        return <Badge className="bg-blue-500 hover:bg-blue-600 border-none w-full justify-center text-[10px] sm:text-xs"><Clock className="w-3 h-3 mr-1"/> Đang làm</Badge>;
      case "CANCELLED": 
        return <Badge variant="destructive" className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-200 w-full justify-center text-[10px] sm:text-xs"><Ban className="w-3 h-3 mr-1"/> Đã hủy</Badge>;
      default: 
        return <Badge variant="outline" className="text-muted-foreground border-dashed w-full justify-center text-[10px] sm:text-xs"><Circle className="w-3 h-3 mr-1"/> Chưa làm</Badge>;
    }
  }

  return (
    <>
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] p-0 gap-0 overflow-hidden border-none shadow-2xl bg-card max-h-[90vh] flex flex-col">
        <div className="relative h-32 bg-gradient-to-r from-slate-800 to-gray-900 shrink-0">
            <div className="absolute -bottom-10 left-8">
                <Avatar className="h-24 w-24 border-[4px] border-background shadow-xl">
                    <AvatarImage src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} className="bg-white object-cover" />
                    <AvatarFallback className="text-2xl font-bold bg-muted text-muted-foreground">NV</AvatarFallback>
                </Avatar>
            </div>
        </div>
        <div className="pt-12 px-8 pb-4 shrink-0 flex flex-col justify-start">
            <h2 className="text-2xl font-bold text-foreground tracking-tight">{user?.fullName}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1 font-medium">
                <Mail className="h-3.5 w-3.5" /> 
                <span>{user?.email}</span>
                <span className="text-muted-foreground/40">•</span>
                <span className="font-mono text-xs flex items-center gap-1 bg-muted/50 px-1.5 py-0.5 rounded">
                    <Hash className="h-3 w-3" /> {user?.id?.substring(0, 8)}
                </span>
            </div>
        </div>
        <Tabs defaultValue="profile" className="w-full flex-1 flex flex-col min-h-0">
          <div className="px-8 border-b border-border bg-muted/10 shrink-0">
            <TabsList className="bg-transparent h-12 p-0 gap-8 w-full justify-start">
              <TabsTrigger value="profile" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-0 font-semibold text-muted-foreground data-[state=active]:text-foreground transition-all">
                Hồ sơ & Phân quyền
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-0 font-semibold text-muted-foreground data-[state=active]:text-foreground transition-all">
                Lịch sử công việc <Badge variant="secondary" className="ml-2 h-5 px-1.5 text-[10px]">{tasks.length}</Badge>
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="profile" className="p-8 space-y-8 mt-0 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <User className="h-3.5 w-3.5" /> Thông tin cá nhân
                    </h3>
                    
                    <div className="space-y-5 opacity-80 select-none pointer-events-none">
                        <div className="space-y-1.5">
                            <Label className="text-[11px] uppercase text-muted-foreground font-semibold">Chức danh</Label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input value={user?.position || "Chưa cập nhật"} readOnly className="pl-9 bg-muted/40 border-transparent font-medium text-foreground" />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[11px] uppercase text-muted-foreground font-semibold">Số điện thoại</Label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input value={user?.phone || "09xx xxx xxx"} readOnly className="pl-9 bg-muted/40 border-transparent font-medium text-foreground" />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[11px] uppercase text-muted-foreground font-semibold">Địa chỉ</Label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input value={user?.address || "Hà Nội, Việt Nam"} readOnly className="pl-9 bg-muted/40 border-transparent font-medium text-foreground" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* phân quyền */}
                <div className="space-y-6">
                    <h3 className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                        <ShieldCheck className="h-3.5 w-3.5" /> Phân quyền hệ thống
                    </h3>

                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 space-y-4 shadow-sm">
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Thay đổi vai trò sẽ ảnh hưởng trực tiếp đến quyền truy cập của nhân viên này vào hệ thống.
                        </p>

                        <div className="space-y-2">
                            <Label className="text-sm font-semibold">Vai trò hiện tại</Label>
                            <select 
                                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-sm font-medium transition-all hover:border-primary cursor-pointer"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="MEMBER"> Nhân viên </option>
                                <option value="ADMIN">Quản trị viên</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
          </TabsContent>

          {/*task history */}
          <TabsContent value="history" className="p-0 mt-0 flex-1 min-h-0 flex flex-col relative">
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
                <div className="space-y-3">
                    {tasks.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-10 text-muted-foreground opacity-50">
                            <Briefcase className="h-10 w-10 mb-2" />
                            <p>Chưa có lịch sử công việc nào.</p>
                        </div>
                    ) : (
                        tasks.map((task) => (
                            <div key={task.id} className="grid grid-cols-[1fr_120px_40px] items-center gap-4 p-4 rounded-lg border border-border bg-card/50 hover:bg-accent/50 transition-colors group">
                                <div className="flex items-start gap-3 overflow-hidden">
                                    <div className="mt-1 shrink-0">
                                        {task.status === 'DONE' ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : 
                                         task.status === 'CANCELLED' ? <XCircle className="h-5 w-5 text-red-500" /> :
                                         <Circle className="h-5 w-5 text-muted-foreground" />}
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className={`font-medium text-sm truncate ${task.status === 'CANCELLED' ? 'line-through text-muted-foreground' : 'text-foreground'}`} title={task.title}>
                                            {task.title}
                                        </h4>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
                                            <CalendarDays className="h-3 w-3" /> {task.date}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex justify-center">
                                    {getTaskStatusBadge(task.status)}
                                </div>
                                <div className="flex justify-end">
                                    {task.status !== 'DONE' && task.status !== 'CANCELLED' && (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 data-[state=open]:opacity-100">
                                                    <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-48">
                                                <DropdownMenuLabel className="text-xs">Quản lý công việc</DropdownMenuLabel>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem onClick={() => handleRevokeClick(task.id)} className="text-orange-600 focus:text-orange-700 cursor-pointer">
                                                    <MinusCircle className="mr-2 h-4 w-4" /> Thu hồi (Gỡ bỏ)
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleStopClick(task.id)} className="text-red-600 focus:text-red-700 cursor-pointer">
                                                    <Ban className="mr-2 h-4 w-4" /> Ngưng (Hủy bỏ)
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
          </TabsContent>
        </Tabs>
        <DialogFooter className="p-6 bg-muted/20 border-t shrink-0 flex items-center justify-end gap-3 mt-auto">
            <Button variant="outline" onClick={onClose} className="h-10 px-6 font-medium">Đóng</Button>
            <Button 
                onClick={handleSaveRole} 
                disabled={mutation.isPending || role === user?.role} 
                className="h-10 px-6 min-w-[130px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-all">
                {mutation.isPending ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : "Lưu thay đổi"}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    <AlertDialog open={!!taskAction} onOpenChange={() => setTaskAction(null)}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    {taskAction?.type === 'REVOKE' ? 'Xác nhận thu hồi công việc' : 'Xác nhận ngưng công việc'}
                </AlertDialogTitle>
                <AlertDialogDescription>
                    {taskAction?.type === 'REVOKE' 
                        ? "Bạn có chắc chắn muốn gỡ bỏ công việc này khỏi danh sách của nhân viên? Công việc sẽ chuyển về trạng thái chưa phân công." 
                        : "Hành động này sẽ hủy bỏ công việc và chuyển trạng thái sang 'Đã hủy'. Bạn có chắc chắn không?"}
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel>Hủy bỏ</AlertDialogCancel>
                <AlertDialogAction 
                    onClick={confirmTaskAction}
                    className={taskAction?.type === 'STOP' ? "bg-red-600 hover:bg-red-700" : "bg-orange-600 hover:bg-orange-700"}>
                    {taskAction?.type === 'REVOKE' ? 'Thu hồi ngay' : 'Xác nhận ngưng'}
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
    </>
  );
}