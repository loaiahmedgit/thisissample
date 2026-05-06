import * as cityRepo from "@/repos/cities";

export async function GET(request, { params }) {
    try {
        // 1. Get BOTH country ("italy") and city ("rome") from the URL
        const { country, city } = await params;

        // 2. Pass BOTH arguments to your repo function
        const data = await cityRepo.read(country, city);

        // 3. Return the data exactly as it is
        if (!data) {
            return Response.json({ error: "Not found" }, { status: 404 });
        }

        return Response.json(data);
    } catch (e) {
        console.error(e);
        return Response.json({ error: "Server error." }, { status: 500 });
    }
}

export async function POST(request, { params }) {
    try {
        const { country, city } = await params;
        const body = await request.json();
        const created = await cityRepo.create({ ...body, country });
        return Response.json(created, { status: 201 });
    } catch (e) {
        console.error(e);
        return Response.json({ error: "Server error." }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    try {
        const { city: cityId } = await params;
        const body = await request.json();
        const updated = await cityRepo.update(cityId, body);
        return Response.json(updated);
    } catch (e) {
        if (e.message === "City not found") {
            return Response.json({ error: "City not found." }, { status: 404 });
        }
        console.error(e);
        return Response.json({ error: "Server error." }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        const { city: cityId } = await params;
        await cityRepo.remove(cityId);
        return new Response(null, { status: 204 });
    } catch (e) {
        if (e.message === "City not found") {
            return Response.json({ error: "City not found." }, { status: 404 });
        }
        console.error(e);
        return Response.json({ error: "Server error." }, { status: 500 });
    }
}