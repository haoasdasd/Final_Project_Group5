import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import { toast } from "sonner";
import { Loader2, Camera } from "lucide-react";

import { Dialog, DialogContent,DialogDescription, DialogHeader, DialogTitle, DialogFooter,} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AddUserDialog({ isOpen, onClose }: Props) {
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    role: "MEMBER",
    position: "",
  });

  const mutation = useMutation({
    mutationFn: (newData: typeof formData) => userService.createUser(newData),
    onSuccess: () => {
      toast.success("Thành công", { description: "Đã tạo hồ sơ nhân viên mới." });
      queryClient.invalidateQueries({ queryKey: ["users"] });
      handleClose();
    },
    onError: () => {
      toast.error("Lỗi", { description: "Không thể kết nối máy chủ." });
    }
  });

  const handleClose = () => {
    onClose();
    setPreview(null);
    setFormData({ fullName: "", email: "", phone: "", dob: "", address: "", role: "MEMBER", position: "" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) {
      toast.warning("Thông tin trống", { description: "Vui lòng nhập Tên và Email." });
      return;
    }
    mutation.mutate(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[800px] bg-background border shadow-2xl p-0 overflow-hidden">
        <DialogHeader className="p-6 bg-muted/30 border-b">
          <DialogTitle className="text-xl font-bold">Tạo hồ sơ nhân sự mới</DialogTitle>
          <DialogDescription>Điền đầy đủ các thông tin cá nhân và vị trí công tác của nhân viên.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="p-8">
          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative group">
                <Avatar className="h-32 w-32 border-2 border-dashed border-muted-foreground/50 group-hover:border-primary transition-all">
                  <AvatarImage src={preview || ""} />
                  <AvatarFallback className="text-2xl bg-muted">Avatar</AvatarFallback>
                </Avatar>
                <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full cursor-pointer hover:scale-110 transition-transform">
                  <Camera className="h-4 w-4" />
                  <input id="avatar-upload" type="file" className="hidden" accept="image/*" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setPreview(URL.createObjectURL(file));
                  }} />
                </label>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Ảnh hồ sơ</p>
            </div>
            <div className="flex-1 space-y-5">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-sm font-semibold text-muted-foreground text-right">Họ tên <span className="text-destructive">*</span></Label>
                <Input className="col-span-3 h-10" placeholder="Nguyễn Văn A" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-sm font-semibold text-muted-foreground text-right">Email <span className="text-destructive">*</span></Label>
                <Input type="email" className="col-span-3 h-10" placeholder="email@congty.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-sm font-semibold text-muted-foreground text-right">Điện thoại</Label>
                <Input className="col-span-3 h-10" placeholder="090x xxx xxx" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-sm font-semibold text-muted-foreground text-right">Ngày sinh</Label>
                <Input type="date" className="col-span-3 h-10" value={formData.dob} onChange={(e) => setFormData({...formData, dob: e.target.value})} />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-sm font-semibold text-muted-foreground text-right">Vị trí</Label>
                <Input className="col-span-3 h-10" placeholder="Ví dụ: Designer, Dev..." value={formData.position} onChange={(e) => setFormData({...formData, position: e.target.value})} />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-sm font-semibold text-muted-foreground text-right">Vai trò</Label>
                <select className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
                  <option value="MEMBER">Nhân viên (Member)</option>
                  <option value="ADMIN">Quản trị viên (Admin)</option>
                </select>
              </div>

              <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-sm font-semibold text-muted-foreground text-right pt-2">Địa chỉ</Label>
                <Input className="col-span-3 h-10" placeholder="Số nhà, Tên đường..." value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
              </div>

            </div>
          </div>
        </form>

        <DialogFooter className="p-6 bg-muted/20 border-t flex gap-3">
          <Button variant="outline" onClick={handleClose} className="px-8 h-10">Hủy bỏ</Button>
          <Button onClick={handleSubmit} disabled={mutation.isPending} className="px-8 h-10 bg-primary font-bold">
            {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Lưu hồ sơ"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}