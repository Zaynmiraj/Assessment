"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const buyer = await prisma.user.create({
        data: {
            name: 'John Doe',
            email: 'john.doe@example.com',
            role: 'buyer',
        },
    });
    const seller = await prisma.user.create({
        data: {
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            role: 'seller',
        },
    });
    const realtor = await prisma.user.create({
        data: {
            name: 'Realtor Rob',
            email: 'realtor.rob@example.com',
            role: 'realtor',
        },
    });
    const project = await prisma.project.create({
        data: {
            name: 'Luxury Villa',
            description: 'A luxury villa with a great view of the ocean.',
            createdById: realtor.id,
        },
    });
    await prisma.transaction.create({
        data: {
            projectId: project.id,
            buyerId: buyer.id,
            sellerId: seller.id,
            amount: 500000.0,
            timestamp: new Date(),
        },
    });
    const groupChat = await prisma.groupChat.create({
        data: {
            projectId: project.id,
            mlsId: 'MLS123456',
            createdAt: new Date(),
        },
    });
    await prisma.groupChatUser.create({
        data: {
            chatId: groupChat.id,
            userId: buyer.id,
        },
    });
    await prisma.groupChatUser.create({
        data: {
            chatId: groupChat.id,
            userId: seller.id,
        },
    });
    await prisma.groupChatUser.create({
        data: {
            chatId: groupChat.id,
            userId: realtor.id,
        },
    });
    await prisma.message.create({
        data: {
            chatId: groupChat.id,
            senderId: buyer.id,
            content: 'Hello, I am interested in this villa.',
            timestamp: new Date(),
        },
    });
    await prisma.message.create({
        data: {
            chatId: groupChat.id,
            senderId: seller.id,
            content: 'Hello! Please let me know if you have any questions.',
            timestamp: new Date(),
        },
    });
    console.log('Seeding completed!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map