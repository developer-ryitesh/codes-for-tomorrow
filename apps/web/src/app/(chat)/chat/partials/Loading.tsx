import { Skeleton } from "@/shared/ui/skeleton";

export default function ChatLoading() {
   return (
      <div className="space-y-4">
         <Skeleton className="h-16 w-full" />
         <div className="space-y-4 h-[calc(100vh-10rem)] overflow-y-auto p-3">
            <div className="flex items-start space-x-3">
               <Skeleton className="w-12 h-12 rounded-full" />
               <Skeleton className="h-28 w-3/4 rounded-lg" />
            </div>
            <div className="flex justify-end">
               <Skeleton className="h-28 w-2/3 rounded-lg" />
            </div>
            <div className="flex items-start space-x-3">
               <Skeleton className="w-12 h-12 rounded-full" />
               <Skeleton className="h-28 w-3/4 rounded-lg" />
            </div>

            <div className="flex justify-end">
               <Skeleton className="h-28 w-2/3 rounded-lg" />
            </div>
         </div>
         <Skeleton className="h-16 w-full mt-4" />
      </div>
   );
}
