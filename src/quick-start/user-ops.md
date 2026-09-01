---
title: 用户操作
icon: user
---

# 用户操作

CSMS 按 **四级管理员 + 学生** 的模型运作。本章把日常操作按身份拆成四个板块：系统管理员、学校管理员、年级管理员、班级管理员。即使部分流程相似，也分别完整写出，方便你只关注自己身份的操作。

> 不确定自己属于哪一级？先看 [权限体系](/guide/roles.md) 的角色对照表。

---

## 按身份查看操作

- [系统管理员（Super Admin）](./user-super-admin.md) — 学校入驻审核、跨校管理、系统级设置、免密登录排障。
- [学校管理员（School Admin）](./user-school-admin.md) — 本校年级 / 班级 / 教师账号管理、本校统计、签发本校 API 凭证。
- [年级管理员（Grade Admin）](./user-grade-admin.md) — 本年级班级管理、年级统计、签发本年级 API 凭证。
- [班级管理员（班主任）](./user-class-admin.md) — 本班学生管理、积分调整、座位表、班级统计。

---

## 相关文档

- 角色模型与权限收敛逻辑 → [权限体系](/guide/roles.md)
- 功能模块说明 → [功能详解](/guide/features.md)
- 数据库组织方式 → [数据模型](/guide/data-model.md)
- 第三方系统对接 → [外部开放 API v1](/reference/api-v1.md)
