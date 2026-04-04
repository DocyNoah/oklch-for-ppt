import { useEffect, useRef, useState } from "react";

let showToastFn: (message: string) => void = () => {};

export function toast(message: string) {
	showToastFn(message);
}

export default function Toast() {
	const [message, setMessage] = useState<string | null>(null);
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		showToastFn = (msg: string) => {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
			}
			setMessage(msg);
			timerRef.current = setTimeout(() => setMessage(null), 2000);
		};

		return () => {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
			}
		};
	}, []);

	if (!message) return null;
	return (
		<div className="toast" role="status" aria-live="polite">
			{message}
		</div>
	);
}
