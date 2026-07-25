import { Injectable } from "@nestjs/common";
import { toSlug } from "../../common/slug";
import { PrismaService } from "../prisma/prisma.service";
import { RedisCacheService } from "../redis/redis-cache.service";
import { CreateMaterialDto } from "./dto/create-material.dto";
import { MATERIALS_CACHE_KEYS } from "./materials.cache-keys";

@Injectable()
export class MaterialsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: RedisCacheService
  ) {}

  async list() {
    const cacheKey = MATERIALS_CACHE_KEYS.list;
    const cached = await this.cache.getJson(cacheKey);
    if (cached) return cached;

    const materials = await this.prisma.material.findMany({
      where: { deletedAt: null },
      orderBy: [{ kind: "asc" }, { name: "asc" }]
    });
    await this.cache.setJson(cacheKey, materials, 300);
    return materials;
  }

  async create(dto: CreateMaterialDto) {
    const slug = dto.slug ? toSlug(dto.slug) : toSlug(dto.name);
    const material = await this.prisma.material.upsert({
      where: { slug },
      update: {
        name: dto.name,
        kind: dto.kind,
        aliases: dto.aliases ?? []
      },
      create: {
        name: dto.name,
        slug,
        kind: dto.kind,
        aliases: dto.aliases ?? []
      }
    });
    await this.cache.del(MATERIALS_CACHE_KEYS.list);
    return material;
  }
}
