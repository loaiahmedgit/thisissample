import prisma from "@/repos/prisma";

// Read either one country (by ID or Name) or all countries
export async function read(idOrName) {
    try {
        if (idOrName) {
            // First, try searching by ID (findUnique)
            const countryById = await prisma.country.findUnique({
                where: { id: idOrName },
                include: {
                    cities: {
                        orderBy: { name: "asc" },
                    },
                },
            });

            if (countryById) return countryById;

            // If not found by ID, search by Name (case-insensitive findFirst)
            return await prisma.country.findFirst({
                where: {
                    name: {
                        equals: idOrName,
                        mode: 'insensitive'
                    }
                },
                include: {
                    cities: {
                        orderBy: { name: "asc" },
                    },
                },
            });
        }

        // Return all countries if no argument is passed
        return await prisma.country.findMany({
            include: {
                cities: {
                    orderBy: { name: "asc" },
                },
                _count: {
                    select: { cities: true },
                },
            },
            orderBy: { name: "asc" },
        });
    } catch (error) {
        throw new Error("Failed to read country: " + error.message);
    }
}

export async function create(data) {
    try {
        return await prisma.country.create({ data });
    } catch (e) {
        throw new Error("Country name must be unique");
    }
}