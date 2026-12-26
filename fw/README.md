# File cập nhật iPair

App khách đọc `latest.json` để biết bản mới nhất. Mỗi lần ra bản mới: bỏ file `.ufw` vào đây, rồi sửa `ver`, `file`, `size`, `sha256` trong `latest.json`. Không sửa `latest.json` thì khách không thấy bản mới.

- `ipair_v1.0.26.ufw` cho iPair
- `ipairpro_v1.0.26.ufw` cho iPair Pro

Từ 2026-12-26 số bản đếm lại từ 1.0.26, mọi bản 1.x là mới hơn 2.x. Bản sau dùng 1.0.27, 1.1.0…, không dùng lại số 2.x.

Không ghi file `_TEST` vào `latest.json`. File ghi trong đó là khách thấy ngay: thử trên chip trước khi bỏ vào.
