# 🔐 Kebijakan Hak Akses (RBAC)

Dokumen ini menjelaskan hak akses yang diterapkan di namespace `mini-platform` (file `k8s/06-rbac-roles.yaml`).

## Peran (Role)

| Role | Boleh melakukan | Resource |
|------|-----------------|----------|
| `developer` | get, list, watch, create, update, patch | pods, services, deployments, configmaps |
| `developer` | get, list | pods/log (melihat log) |
| `viewer` | get, list, watch (hanya melihat) | pods, services, deployments |

## Pengikatan (RoleBinding)

| RoleBinding | Pengguna | Role |
|-------------|----------|------|
| `developer-binding` | `student` | `developer` |
| `viewer-binding` | `guest` | `viewer` |

## Prinsip

- **Least privilege**: setiap pengguna hanya mendapat izin yang dibutuhkan.
- Peran berlaku hanya di namespace `mini-platform`, bukan di seluruh klaster.

## Cara memeriksa

```bash
kubectl get role,rolebinding,serviceaccount -n mini-platform
kubectl auth can-i delete pods -n mini-platform --as=guest
```
