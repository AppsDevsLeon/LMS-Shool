import { cn } from "@/lib/utils";
import { Progress } from "./ui/progress";

// Colores según variante
const colorByVariant = {
  default: "text-sky-700",
  success: "text-emerald-700",
};

// Tamaños de texto según variante
const sizeByVariant = {
  default: "text-sm",
  sm: "text-xs",
};

export const CourseProgress = ({ value, variant, size }) => {
  return (
    <div aria-label="Progreso del curso">
      <Progress
        value={value}
        variant={variant}
        className={cn("h-2", !variant && "text-sky-700")}
      />
      <p
        className={cn(
          "font-medium mt-2 text-sky-700",
          colorByVariant[variant || "default"],
          sizeByVariant[size || "default"]
        )}
      >
        {Math.round(value)}% completado
      </p>
    </div>
  );
};
