import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "./client/client.js";

const prisma = new PrismaClient({
    adapter: new PrismaLibSql({
        url: process.env.DATABASE_URL ?? "",
    }),
});

const seed = async () => {
    await prisma.country.create({
        data: {
            name: "Japan",
            population: 126146099,
            area: 377975,
            cities: {
                create: [
                    { name: "Tokyo", population: 13929286, capital: true, visited: false },
                    { name: "Osaka", population: 2691658, capital: false, visited: false },
                    { name: "Nagoya", population: 2296100, capital: false, visited: false },
                    { name: "Kyoto", population: 1459100, capital: false, visited: false },
                ],
            },
        },
    });

    await prisma.country.create({
        data: {
            name: "Iceland",
            population: 389444,
            area: 103125,
            cities: {
                create: [
                    { name: "Akureyri", population: 18250, capital: false, visited: false },
                    { name: "Garðabær", population: 17500, capital: false, visited: false },
                    { name: "Reykjanesbær", population: 15000, capital: false, visited: false },
                ],
            },
        },
    });

    await prisma.country.create({
        data: {
            name: "Italy",
            population: 60365558,
            area: 301338,
            cities: {
                create: [
                    { name: "Milan", population: 1395000, capital: false, visited: false },
                    { name: "Rome", population: 2873000, capital: true, visited: false },
                    { name: "Turin", population: 935000, capital: false, visited: false },
                ],
            },
        },
    });

    console.log("Seeded!");
};

try {
    await seed();
    await prisma.$disconnect();
} catch (e) {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
}