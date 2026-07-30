"use client"

import { motion } from "framer-motion"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Eye, Edit, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

const pages = [
  { name: "Homepage", status: "published", updated: "2 days ago", views: "12.4K" },
  { name: "Blog", status: "published", updated: "5 days ago", views: "8.1K" },
  { name: "Pricing", status: "published", updated: "1 week ago", views: "6.3K" },
  { name: "About", status: "draft", updated: "2 weeks ago", views: "0" },
  { name: "FAQ", status: "published", updated: "3 days ago", views: "3.7K" },
]

export default function AdminContentPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          <GradientText gradient="mixed">Content Management</GradientText>
        </h1>
        <p className="text-white/50 text-sm mt-1">Manage pages, blog posts, and site content.</p>
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-lg text-white/90">Site Pages</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-white/40 font-medium">Page</th>
                <th className="text-left p-4 text-white/40 font-medium">Status</th>
                <th className="text-left p-4 text-white/40 font-medium">Updated</th>
                <th className="text-left p-4 text-white/40 font-medium">Views</th>
                <th className="text-right p-4 text-white/40 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page.name} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                  <td className="p-4 text-white/80">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-white/30" />
                      {page.name}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      page.status === "published" ? "text-emerald-400 bg-emerald-500/10" : "text-yellow-400 bg-yellow-500/10"
                    )}>
                      {page.status}
                    </span>
                  </td>
                  <td className="p-4 text-white/50 text-xs">{page.updated}</td>
                  <td className="p-4 text-white/50">{page.views}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/80 hover:bg-white/5 transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/80 hover:bg-white/5 transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-red-400/50 hover:text-red-400 hover:bg-red-500/5 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  )
}
