import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const passwordHash = await bcrypt.hash('123456', 10);

  // 匹配 Figma Sidebar 用户顺序: PNG头像 + 文字头像(刘/C/Z)
  const users = [
    // 1-2: PNG头像
    { account: 'user01@talon.com', username: '陈明', avatarType: '人物01', avatarText: '陈', avatarBgColor: '#FFD45E' },
    { account: 'user02@talon.com', username: '李华', avatarType: '人物02', avatarText: '李', avatarBgColor: '#69B1FF' },
    // 3: 文字头像 "刘"
    { account: 'coolchenfgeng@gmail.com', username: '刘星', avatarType: 'text', avatarText: '刘', avatarBgColor: '#FFD45E' },
    // 4-6: PNG头像
    { account: 'zhaoxin@talon.com', username: '赵欣', avatarType: '人物04', avatarText: '赵', avatarBgColor: '#32C95A' },
    { account: 'wangmeili@talon.com', username: '王美丽', avatarType: '人物03', avatarText: '王', avatarBgColor: '#FFC88C' },
    { account: 'wuchangshuo@talon.com', username: '吴昌硕', avatarType: '人物02', avatarText: '吴', avatarBgColor: '#69B1FF' },
    // 7: 文字头像 "C"
    { account: 'user07@talon.com', username: '陈晨', avatarType: 'text', avatarText: 'C', avatarBgColor: '#C3ABFF' },
    // 8-9: PNG头像
    { account: 'dongqichang@talon.com', username: '董其昌', avatarType: '人物06', avatarText: '董', avatarBgColor: '#FEADFF' },
    { account: 'cuixiaolin@talon.com', username: '崔晓琳', avatarType: '人物01', avatarText: '崔', avatarBgColor: '#FFD45E' },
    // 10: 文字头像 "Z"
    { account: 'user10@talon.com', username: '张伟', avatarType: 'text', avatarText: 'Z', avatarBgColor: '#69B1FF' },
  ];

  const createdUsers: any[] = [];
  for (const user of users) {
    const created = await prisma.user.upsert({
      where: { account: user.account },
      update: user,
      create: { ...user, passwordHash },
    });
    createdUsers.push(created);
    console.log(`  User: ${created.username} (${created.avatarType === 'text' ? '文字-' + created.avatarText : created.avatarType})`);
  }

  // 种子评论（与Figma设计内容一致）
  const seedComments = [
    {
      content: '点赞这次新上行的财务审批系统！ 以前报销流程简直是职场黑洞，现在手机上一键提交，进度透明化，平均打款时间缩短了一半。这种能实实在在减少无效内耗的工具升级，建议全公司推广。',
      cardColor: 'purple', backBarColor: 'orange', rotation: 10, backBarRotation: -20,
      positionX: 325, positionY: 193,
    },
    {
      content: '感谢公司在休息区增设的静音舱。这对我们这种需要深度思考的岗位太有用了。当开放式办公区太吵时，能有一个独立的小空间临时打个电话或赶个方案，极大地提升了幸福感。',
      cardColor: 'purple', backBarColor: 'orange', rotation: -10, backBarRotation: -40,
      positionX: 1235, positionY: 241,
    },
    {
      content: '部门最近出现了很严重的表演性加班风气。领导不走没人敢走，哪怕手头工作已经做完了。这种靠时长来衡量产出的逻辑很过时，不仅消耗了大家的耐心，更降低了白天的核心效率。',
      cardColor: 'green', backBarColor: 'blue', rotation: -10, backBarRotation: -40,
      positionX: 629, positionY: 231,
    },
    {
      content: '目前业务侧和技术侧的沟通成本极高。每次遇到边界模糊的问题，第一反应不是如何解决，而是先自证清白。如果KPI里不加入协作维度的考评，项目推进只会越来越慢。',
      cardColor: 'pinkGradient', backBarColor: 'yellow', rotation: 10, backBarRotation: -20,
      positionX: 913, positionY: 195,
    },
    {
      content: '最近公司规模扩大，工位排布变得非常紧密。虽然理解空间压力，但希望能优化一下通风系统，目前下午时段二氧化碳浓度体感偏高，容易导致员工犯困。',
      cardColor: 'pinkGradient', backBarColor: 'yellow', rotation: -10, backBarRotation: -40,
      positionX: 296, positionY: 435,
    },
    {
      content: '很多老员工发现，新入职同事的倒挂现象比较明显。如果公司没有一套明确的调薪机制来对标市场水平，很难留住核心骨干，建议HR能给出一份更具说服力的职级薪酬矩阵。',
      cardColor: 'blue', backBarColor: 'violet', rotation: -10, backBarRotation: -40,
      positionX: 879, positionY: 475,
    },
    {
      content: '领导层能直面员工关于业务缩减的质疑，这种坦诚的态度在这个阶段非常重要。知道了公司的难处和未来的具体策略，大家干起活来也更有底气。',
      cardColor: 'orangeGradient', backBarColor: 'cyan', rotation: 10, backBarRotation: -20,
      positionX: 578, positionY: 489,
    },
    {
      content: '现在的内训频率很高，这点体现了公司对员工成长的重视。但课程内容有些过于理论化，建议多邀请一线实战派同事分享案例，减少一些大话、套话。',
      cardColor: 'yellowGradient', backBarColor: 'blue', rotation: 10, backBarRotation: -20,
      positionX: 1163, positionY: 449,
    },
  ];

  // 删除旧评论，重新创建
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();

  const createdComments: any[] = [];
  for (let i = 0; i < seedComments.length; i++) {
    const comment = seedComments[i];
    const user = createdUsers[i % createdUsers.length];
    const created = await prisma.comment.create({
      data: { ...comment, userId: user.id },
    });
    createdComments.push(created);
    console.log(`  Comment: "${comment.content.substring(0, 30)}..." by ${user.username}`);
  }

  // 为每条评论随机分配0~5个初始点赞（符合PDF/Figma原型）
  for (const comment of createdComments) {
    // 随机决定0~5个点赞
    const likeCount = Math.floor(Math.random() * 6); // 0, 1, 2, 3, 4, or 5
    // 随机选择不重复的用户来点赞（排除评论作者自己）
    const authorId = comment.userId;
    const availableUsers = createdUsers.filter((u: any) => u.id !== authorId);
    // Fisher-Yates shuffle then take first likeCount
    const shuffled = [...availableUsers].sort(() => Math.random() - 0.5);
    const likers = shuffled.slice(0, Math.min(likeCount, shuffled.length));

    for (const liker of likers) {
      try {
        await prisma.like.create({
          data: { userId: liker.id, commentId: comment.id },
        });
      } catch {
        // 忽略重复点赞（unique constraint）
      }
    }
    if (likers.length > 0) {
      console.log(`    → ${likers.length} likes on "${(comment as any).content?.substring(0, 20) || comment.id}..."`);
    }
  }

  console.log('\nSeed complete! 10 users, 8 comments with random likes');
  console.log('Login: coolchenfgeng@gmail.com / 123456');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
