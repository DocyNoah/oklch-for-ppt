import { useEffect, useState } from "react";

let showToastFn: (message: string) => void = () => {};

export function toast(message: string) {
	showToastFn(message);
}

export default function Toast() {
	const [message, setMessage] = useState<string | null>(null);

	useEffect(() => {
		showToastFn = (msg: string) => {
			setMessage(msg);
			setTimeout(() => setMessage(null), 2000);
		};
	}, []);

	if (!message) return null;
	return <div className="toast">{message}</div>;
}
