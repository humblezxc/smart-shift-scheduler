"use client";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { deleteTimeOffRequest } from "../actions";
import { toast } from "sonner";
import { useLanguage } from "@/context/language-context";

export function DeleteTimeOffButton({ id }: { id: number }) {
    const { t } = useLanguage();
    const handleDelete = async () => {
        const res = await deleteTimeOffRequest(id);
        if (res.error) toast.error("Error");
        else toast.success("Request removed");
    };

    return (
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-600" onClick={handleDelete} aria-label={t("common.delete_request")}>
            <Trash2 className="w-4 h-4" />
        </Button>
    );
}