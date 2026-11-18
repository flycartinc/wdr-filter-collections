import * as React from "react"

import {cn} from "@/src/lib/utils"
import {Button} from "@/src/components/ui/button"

/**
 * Returns an array of page numbers and 'ellipsis' for rendering.
 * e.g. [1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]
 */
function getPageNumbers(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
    if (totalPages <= 0) return []
    if (totalPages <= 7) {
        return Array.from({length: totalPages}, (_, i) => i + 1)
    }
    const pages: (number | 'ellipsis')[] = []
    const showLeft = currentPage > 3
    const showRight = currentPage < totalPages - 2

    pages.push(1)
    if (showLeft) pages.push('ellipsis')

    const start = Math.max(2, currentPage - 1)
    const end = Math.min(totalPages - 1, currentPage + 1)
    for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i)
    }

    if (showRight) pages.push('ellipsis')
    if (totalPages > 1) pages.push(totalPages)

    return pages
}

const Pagination = ({
                        className,
                        ...props
                    }: React.ComponentProps<'nav'>) => (
    <nav
        role="navigation"
        aria-label="pagination"
        className={cn("wdr-rbbt-flex wdr-rbbt-items-center", className)}
        {...props}
    />
)
Pagination.displayName = "Pagination"

const PaginationContent = React.forwardRef<
    HTMLUListElement,
    React.ComponentProps<'ul'>
>(({className, ...props}, ref) => (
    <ul
        ref={ref}
        className={cn(
            "wdr-rbbt-flex wdr-rbbt-flex-row wdr-rbbt-items-center wdr-rbbt-gap-1",
            className
        )}
        {...props}
    />
))
PaginationContent.displayName = "PaginationContent"

const PaginationItem = React.forwardRef<
    HTMLLIElement,
    React.ComponentProps<'li'>
>(({className, ...props}, ref) => (
    <li ref={ref} className={cn("", className)} {...props} />
))
PaginationItem.displayName = "PaginationItem"

type PaginationLinkProps = {
    isActive?: boolean
} & React.ComponentProps<'button'>

const PaginationLink = ({
                            className,
                            isActive,
                            ...props
                        }: PaginationLinkProps) => (
    <Button
        aria-current={isActive ? "page" : undefined}
        variant={isActive ? "default" : "outline"}
        size="icon"
        className={cn(
            "wdr-rbbt-h-8 wdr-rbbt-w-8 wdr-rbbt-min-w-8 wdr-rbbt-text-xs",
            isActive && "wdr-rbbt-pointer-events-none",
            className
        )}
        {...props}
    />
)
PaginationLink.displayName = "PaginationLink"

const PaginationPrevious = ({
                                className,
                                ...props
                            }: React.ComponentProps<typeof Button>) => (
    <Button
        aria-label="Go to previous page"
        variant="outline"
        size="icon"
        className={cn("wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-h-8 wdr-rbbt-w-8 wdr-rbbt-min-w-8 wdr-rbbt-border-gray-300 wdr-rbbt-rounded-lg", className)}
        {...props}
    >
        <i className="wdr wdrf-chevron-small-left wdr-rbbt-text-[20px]" aria-hidden/>
    </Button>
)
PaginationPrevious.displayName = "PaginationPrevious"

const PaginationNext = ({
                            className,
                            ...props
                        }: React.ComponentProps<typeof Button>) => (
    <Button
        aria-label="Go to next page"
        variant="outline"
        size="icon"
        className={cn("wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-h-8 wdr-rbbt-w-8 wdr-rbbt-min-w-8 wdr-rbbt-border-gray-300 wdr-rbbt-rounded-lg", className)}
        {...props}
    >
        <i className="wdr wdrf-chevron-small-right wdr-rbbt-text-[20px]" aria-hidden/>
    </Button>
)
PaginationNext.displayName = "PaginationNext"

const PaginationEllipsis = ({
                                className,
                                ...props
                            }: React.ComponentProps<'span'>) => (
    <span
        aria-hidden
        className={cn(
            "wdr-rbbt-flex wdr-rbbt-h-8 wdr-rbbt-w-8 wdr-rbbt-min-w-8 wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-text-xs wdr-rbbt-text-muted-foreground",
            className
        )}
        {...props}
    >
        …
    </span>
)
PaginationEllipsis.displayName = "PaginationEllipsis"

export interface PaginationControlsProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
    className?: string
    /** Smaller variant for use inside cards (e.g. logs panel) */
    size?: 'default' | 'sm'
}

function PaginationControls({
                                currentPage,
                                totalPages,
                                onPageChange,
                                className,
                                size = 'default',
                            }: PaginationControlsProps) {
    const pages = getPageNumbers(currentPage, totalPages)
    const isSm = size === 'sm'

    if (totalPages <= 0) return null

    return (
        <Pagination className={className}>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        className={isSm ? 'wdr-rbbt-h-7 wdr-rbbt-w-7 wdr-rbbt-min-w-7 [&_svg]:wdr-rbbt-h-3.5 [&_svg]:wdr-rbbt-w-3.5' : undefined}
                        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                        disabled={currentPage <= 1}
                    />
                </PaginationItem>
                {pages.map((p, i) => (
                    <PaginationItem key={p === 'ellipsis' ? `ellipsis-${i}` : p}>
                        {p === 'ellipsis' ? (
                            <PaginationEllipsis
                                className={isSm ? 'wdr-rbbt-h-7 wdr-rbbt-w-7 wdr-rbbt-min-w-7 wdr-rbbt-text-[10px]' : undefined}/>
                        ) : (
                            <PaginationLink
                                className={isSm ? 'wdr-rbbt-h-7 wdr-rbbt-w-7 wdr-rbbt-min-w-7 wdr-rbbt-text-[10px]' : undefined}
                                isActive={currentPage === p}
                                onClick={() => onPageChange(p as number)}
                            >
                                {p}
                            </PaginationLink>
                        )}
                    </PaginationItem>
                ))}
                <PaginationItem>
                    <PaginationNext
                        className={isSm ? 'wdr-rbbt-h-7 wdr-rbbt-w-7 wdr-rbbt-min-w-7 [&_svg]:wdr-rbbt-h-3.5 [&_svg]:wdr-rbbt-w-3.5' : undefined}
                        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage >= totalPages}
                    />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    )
}

export {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
    PaginationControls,
}
