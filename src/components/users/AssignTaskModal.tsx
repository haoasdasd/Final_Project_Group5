import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { taskService } from "@/services/task.service";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface User {
  id: string;
  fullName: string;
  email: string;
}

interface Props {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AssignTaskModal({ user, isOpen, onClose }: Props) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      return await taskService.createTask(title, desc, priority, dueDate);
    },
    onSuccess: () => {
      toast.success("Giao việc thành công", {
        description: `Nhiệm vụ đã được gán cho nhân viên ${user?.fullName}`,
        duration: 3000,
      });
      handleClose();
    },
    onError: (error: any) => {
      console.error(error);
      toast.error("Không thể giao việc", {
        description: "Vui lòng kiểm tra lại kết nối server.",
      });
    },
  });

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setTitle("");
      setDesc("");
      setPriority("Medium");
      setDueDate("");
    }, 300);
  };

  const handleSubmit = () => {
    if (!title.trim()) {
        toast.warning("Thông tin chưa đủ", {
            description: "Vui lòng nhập tiêu đề công việc.",
        });
        return;
    }
    mutation.mutate();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[700px] bg-background p-0 gap-0 border shadow-lg">
        <div className="px-8 py-6 border-b bg-muted/40">
          <DialogTitle className="text-xl font-bold text-foreground">
            Phân công nhiệm vụ mới
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted-foreground">
            Bạn đang tạo công việc mới dành cho nhân viên <span className="font-semibold text-foreground">{user?.fullName}</span> ({user?.email}).
          </DialogDescription>
        </div>
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold text-foreground">
              Tiêu đề công việc <span className="text-destructive">*</span>
            </Label>
            <Input 
              id="title"
              placeholder="Nhập tên đầu việc..." 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 border-input bg-background focus-visible:ring-primary"/>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <Label htmlFor="priority" className="text-sm font-semibold text-foreground">
                Mức độ ưu tiên
              </Label>
              <select 
                id="priority"
                className="flex h-11 w-full rounded-md border border-input bg-background text-foreground px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}>
                <option value="Low">Thấp</option>
                <option value="Medium">Trung bình</option>
                <option value="High">Cao</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate" className="text-sm font-semibold text-foreground">
                Ngày hết hạn
              </Label>
              <Input 
                id="dueDate"
                type="date" 
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="h-11 border-input bg-background block" 
                style={{ colorScheme: "dark" }}/> //icon tự độgn sáng
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="desc" className="text-sm font-semibold text-foreground">
              Nội dung chi tiết
            </Label>
            <Textarea 
              id="desc"
              placeholder="Mô tả các yêu cầu cần thực hiện..." 
              className="min-h-[120px] resize-none border-input bg-background p-3 text-sm leading-relaxed"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>
        </div>
        <div className="px-8 py-5 bg-muted/40 border-t flex justify-end gap-3">
          <Button variant="outline"  onClick={handleClose} 
            className="h-11 px-6">Đóng
          </Button>
          <Button 
            onClick={handleSubmit} disabled={mutation.isPending} 
            className="h-11 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-medium min-w-[120px]">
            {mutation.isPending ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Đang xử lý...
                </span>
            ) : (
                "Xác nhận giao việc"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}