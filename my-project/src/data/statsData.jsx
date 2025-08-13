 import { Users, Package, CheckCircle, XCircle } from "lucide-react";

 const statsData = [
   {
     title: "Total Users",
     value: "116",
     icon: <Users className="h-6 w-6" />,
     lightBg: "bg-blue-100",
     darkBg: "bg-blue-900/30",
     lightText: "text-blue-800",
     darkText: "text-blue-200",
     lightIcon: "text-blue-600",
     darkIcon: "text-blue-400"
   },
   {
     title: "Total Products",
     value: "100",
     icon: <Package className="h-6 w-6" />,
     lightBg: "bg-green-100",
     darkBg: "bg-green-900/30",
     lightText: "text-green-800",
     darkText: "text-green-200",
     lightIcon: "text-green-600",
     darkIcon: "text-green-400"
   },
   {
     title: "Assigned Products",
     value: "10",
     icon: <CheckCircle className="h-6 w-6" />,
     lightBg: "bg-purple-100",
     darkBg: "bg-purple-900/30",
     lightText: "text-purple-800",
     darkText: "text-purple-200",
     lightIcon: "text-purple-600",
     darkIcon: "text-purple-400"
   },
   {
     title: "Unassigned Products",
     value: "90",
     icon: <XCircle className="h-6 w-6" />,
     lightBg: "bg-orange-100",
   darkBg: "bg-orange-900/30",
     lightText: "text-orange-800",
     darkText: "text-orange-200",
     lightIcon: "text-orange-600",
     darkIcon: "text-orange-400"
   }
 ];

 export default statsData; 