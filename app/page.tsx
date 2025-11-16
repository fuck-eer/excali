import CreateSession from "@/components/CreateSession";
import MainHeading from "@/components/MainHeading";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { Spotlight } from "@/components/ui/spotlight-new";
import React from "react";

const page = () => {
	return (
		<div className='relative w-screen h-screen flex items-center justify-center flex-col overflow-hidden'>
			<MainHeading />
			<CreateSession />

			{/* <BackgroundBeams /> */}
		</div>
	);
};

export default page;
