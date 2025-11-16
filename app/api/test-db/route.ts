import { NextResponse } from "next/server";
import { getDatabase } from "@/features/SaveToMongo/db/mongodb";

export async function GET() {
	try {
		const db = await getDatabase();

		// Test connection by pinging the database
		await db.admin().ping();

		// List all collections
		const collections = await db.listCollections().toArray();

		return NextResponse.json({
			success: true,
			message: "Connected to MongoDB successfully!",
			collections: collections.map((col) => col.name),
		});
	} catch (error) {
		console.error("MongoDB connection error:", error);
		return NextResponse.json(
			{
				success: false,
				message: "Failed to connect to MongoDB",
				error: error instanceof Error ? error.message : "Unknown error",
			},
			{ status: 500 }
		);
	}
}
