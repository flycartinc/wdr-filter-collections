type ToastType = "success" | "error" | "warning" | "info";

type ToastOptions = {
    duration?: number;
};

const DEFAULT_DURATION = 5000;
const CONTAINER_CLASS = "wdr-notification";
const TOAST_POSITION_TOP = "64px";
const TOAST_POSITION_RIGHT = "20px";
const getContainer = (): HTMLElement => {
    const existing = document.querySelector<HTMLElement>(`.${CONTAINER_CLASS}`);
    if (existing) return existing;

    const container = document.createElement("div");
    container.className = CONTAINER_CLASS;
    container.setAttribute("aria-live", "polite");
    container.setAttribute("aria-atomic", "false");
    container.style.setProperty("--wdr-toast-top", TOAST_POSITION_TOP);
    container.style.setProperty("--wdr-toast-right", TOAST_POSITION_RIGHT);
    document.body.appendChild(container);

    return container;
};

const getIconForType = (type: ToastType) => {
    switch (type) {
        case "success": return "wdrf-tick-circle";
        case "error": return "wdrf-danger";
        case "warning": return "wdrf-danger";
        case "info": return "wdrf-info-circle";
        default: return "wdrf-info-circle";
    }
};

const createToast = (type: ToastType, message: string, options?: ToastOptions) => {
    if (typeof document === "undefined") return;

    const container = getContainer();
    const toast = document.createElement("div");
    toast.className = `wdr-toast ${type}`;
    toast.setAttribute("role", "status");

    const iconContainer = document.createElement("div");
    iconContainer.className = `wdr-toast-icon wdr-toast-icon-${type}`;
    const icon = document.createElement("i");
    icon.className = `wdr ${getIconForType(type)}`;
    icon.setAttribute("aria-hidden", "true");
    iconContainer.appendChild(icon);

    const content = document.createElement("div");
    content.className = "wdr-toast-content";
    const msg = document.createElement("span");
    msg.className = "wdr-toast-msg";
    // Allow basic HTML formatting like bold tags for titles
    msg.innerHTML = message;
    content.appendChild(msg);

    const close = document.createElement("button");
    close.type = "button";
    close.className = "wdr-toast-close";
    close.setAttribute("aria-label", "Close notification");
    close.innerHTML = `<i class="wdr wdrf-x" aria-hidden="true"></i>`;

    toast.appendChild(iconContainer);
    toast.appendChild(content);
    toast.appendChild(close);
    container.appendChild(toast);

    const removeToast = () => {
        window.clearTimeout(timeoutId);
        if (toast.parentElement) {
            toast.parentElement.removeChild(toast);
        }
    };

    close.addEventListener("click", removeToast);

    const duration = options?.duration ?? DEFAULT_DURATION;
    let timeoutId = window.setTimeout(removeToast, duration);
    let remaining = duration;
    let start = Date.now();

    toast.addEventListener("mouseenter", () => {
        window.clearTimeout(timeoutId);
        remaining -= Date.now() - start;
    });

    toast.addEventListener("mouseleave", () => {
        start = Date.now();
        timeoutId = window.setTimeout(removeToast, Math.max(remaining, 200));
    });
};

export const toast = {
    success: (message: string, options?: ToastOptions) => createToast("success", message, options),
    error: (message: string, options?: ToastOptions) => createToast("error", message, options),
    warning: (message: string, options?: ToastOptions) => createToast("warning", message, options),
    info: (message: string, options?: ToastOptions) => createToast("info", message, options),
};
