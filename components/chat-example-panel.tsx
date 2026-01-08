"use client"

import {
    Cloud,
    FileText,
    GitBranch,
    Palette,
    Terminal,
    Zap,
} from "lucide-react"
import { useDictionary } from "@/hooks/use-dictionary"
import { getAssetUrl } from "@/lib/base-path"

interface ExampleCardProps {
    icon: React.ReactNode
    title: string
    description: string
    onClick: () => void
    isNew?: boolean
}

function ExampleCard({
    icon,
    title,
    description,
    onClick,
    isNew,
}: ExampleCardProps) {
    const dict = useDictionary()

    return (
        <button
            onClick={onClick}
            className={`group w-full text-left p-4 rounded-2xl border-2 bg-card/80 backdrop-blur-sm hover:bg-accent/60 hover:border-primary/40 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] ${
                isNew
                    ? "border-primary/50 ring-2 ring-primary/10 shadow-sm"
                    : "border-border/50"
            }`}
        >
            <div className="flex items-start gap-3.5">
                <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm ${
                        isNew
                            ? "bg-gradient-to-br from-primary/25 to-primary/15 group-hover:from-primary/30 group-hover:to-primary/20 group-hover:shadow-md group-hover:scale-105"
                            : "bg-gradient-to-br from-primary/15 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 group-hover:shadow-md group-hover:scale-105"
                    }`}
                >
                    {icon}
                </div>
                <div className="min-w-0 pt-0.5">
                    <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                            {title}
                        </h3>
                        {isNew && (
                            <span className="px-2 py-0.5 text-[10px] font-bold bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full shadow-sm">
                                {dict.common.new}
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-muted-foreground/80 mt-1 line-clamp-2 leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>
        </button>
    )
}

export default function ExamplePanel({
    setInput,
    setFiles,
    minimal = false,
}: {
    setInput: (input: string) => void
    setFiles: (files: File[]) => void
    minimal?: boolean
}) {
    const dict = useDictionary()

    const handleReplicateFlowchart = async () => {
        setInput("Replicate this flowchart.")

        try {
            const response = await fetch(getAssetUrl("/example.png"))
            const blob = await response.blob()
            const file = new File([blob], "example.png", { type: "image/png" })
            setFiles([file])
        } catch (error) {
            console.error(dict.errors.failedToLoadExample, error)
        }
    }

    const handleReplicateArchitecture = async () => {
        setInput("Replicate this in aws style")

        try {
            const response = await fetch(getAssetUrl("/architecture.png"))
            const blob = await response.blob()
            const file = new File([blob], "architecture.png", {
                type: "image/png",
            })
            setFiles([file])
        } catch (error) {
            console.error(dict.errors.failedToLoadExample, error)
        }
    }

    const handlePdfExample = async () => {
        setInput("Summarize this paper as a diagram")

        try {
            const response = await fetch(getAssetUrl("/chain-of-thought.txt"))
            const blob = await response.blob()
            const file = new File([blob], "chain-of-thought.txt", {
                type: "text/plain",
            })
            setFiles([file])
        } catch (error) {
            console.error(dict.errors.failedToLoadExample, error)
        }
    }

    return (
        <div className={minimal ? "" : "py-6 px-3 animate-fade-in"}>
            {!minimal && (
                <>
                    {/* MCP Server Notice */}
                    <a
                        href="https://github.com/DayuanJiang/next-ai-draw-io/tree/main/packages/mcp-server"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mb-5 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 via-blue-500/8 to-purple-500/5 border-2 border-purple-500/20 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300 group hover:-translate-y-0.5"
                    >
                        <div className="flex items-center gap-3.5">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-blue-500/20 flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                                <Terminal className="w-5 h-5 text-purple-500" />
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-foreground group-hover:text-purple-500 transition-colors duration-200">
                                        {dict.examples.mcpServer}
                                    </span>
                                    <span className="px-2 py-0.5 text-[10px] font-bold bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full shadow-sm">
                                        {dict.examples.preview}
                                    </span>
                                </div>
                                <p className="text-xs text-muted-foreground/80 mt-0.5">
                                    {dict.examples.mcpDescription}
                                </p>
                            </div>
                        </div>
                    </a>

                    {/* Welcome section */}
                    <div className="text-center mb-8">
                        <h2 className="text-xl font-bold text-foreground mb-2.5 tracking-tight">
                            {dict.examples.title}
                        </h2>
                        <p className="text-sm text-muted-foreground/80 max-w-sm mx-auto leading-relaxed">
                            {dict.examples.subtitle}
                        </p>
                    </div>
                </>
            )}

            {/* Examples grid */}
            <div className="space-y-4">
                {!minimal && (
                    <p className="text-xs font-semibold text-muted-foreground/70 uppercase tracking-widest px-1">
                        {dict.examples.quickExamples}
                    </p>
                )}

                <div className="grid gap-2.5">
                    <ExampleCard
                        icon={<FileText className="w-5 h-5 text-primary" />}
                        title={dict.examples.paperToDiagram}
                        description={dict.examples.paperDescription}
                        onClick={handlePdfExample}
                        isNew
                    />

                    <ExampleCard
                        icon={<Zap className="w-5 h-5 text-primary" />}
                        title={dict.examples.animatedDiagram}
                        description={dict.examples.animatedDescription}
                        onClick={() => {
                            setInput(
                                "Give me a **animated connector** diagram of transformer's architecture",
                            )
                            setFiles([])
                        }}
                    />

                    <ExampleCard
                        icon={<Cloud className="w-5 h-5 text-primary" />}
                        title={dict.examples.awsArchitecture}
                        description={dict.examples.awsDescription}
                        onClick={handleReplicateArchitecture}
                    />

                    <ExampleCard
                        icon={<GitBranch className="w-5 h-5 text-primary" />}
                        title={dict.examples.replicateFlowchart}
                        description={dict.examples.replicateDescription}
                        onClick={handleReplicateFlowchart}
                    />

                    <ExampleCard
                        icon={<Palette className="w-5 h-5 text-primary" />}
                        title={dict.examples.creativeDrawing}
                        description={dict.examples.creativeDescription}
                        onClick={() => {
                            setInput("Draw a cat for me")
                            setFiles([])
                        }}
                    />
                </div>

                <p className="text-[11px] text-muted-foreground/50 text-center mt-5 italic">
                    {dict.examples.cachedNote}
                </p>
            </div>
        </div>
    )
}
