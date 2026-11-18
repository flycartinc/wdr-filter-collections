import {type ClassValue, clsx} from "clsx"
import {twMerge} from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const WDR_V3_ROOT_ID = "wdr-main"

/**
 * Target for Radix/Vaul portals so floating UI inherits Barlow from the admin root.
 */
export function getWdrV3PortalContainer(): HTMLElement | null {
    if (typeof document === "undefined") return null
    return document.getElementById(WDR_V3_ROOT_ID)
}
