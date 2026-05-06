import prisma from "@/repos/prisma";

export async function read(countryId, cityId) {
  const countries = await prisma.country.findMany({
    include: {
      cities: {
        orderBy: { name: "asc" },
      },
    },
  });

  const country = countries.find(
    (item) =>
      item.id === countryId ||
      item.name.toLowerCase() === countryId.toLowerCase(),
  );

  if (!country) {
    return null;
  }

  if (!cityId) {
    return country.cities;
  }

  const city = country.cities.find(
    (item) =>
      item.id === cityId || item.name.toLowerCase() === cityId.toLowerCase(),
  );

  if (!city) {
    return null;
  }

  return {
    ...city,
    country: {
      id: country.id,
      name: country.name,
      population: country.population,
      area: country.area,
    },
  };
}

export async function create(data) {
  return await prisma.city.create({ data });
}

export async function update(id, data) {
  try {
    return await prisma.city.update({
      where: { id },
      data,
    });
  } catch (_e) {
    throw new Error("City not found");
  }
}

export async function remove(id) {
  try {
    return await prisma.city.delete({
      where: { id },
    });
  } catch (_e) {
    throw new Error("City not found");
  }
}
