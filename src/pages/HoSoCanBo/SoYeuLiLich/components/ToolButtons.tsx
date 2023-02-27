import { getFileHoSo, putAnhHoSo } from '@/services/HoSoCanBo/hosocanbo';
import { EditOutlined, FileWordOutlined, LockOutlined, SaveOutlined } from '@ant-design/icons';
import { Button, Col, message, Modal, Popconfirm, Row, Tooltip } from 'antd';
import fileDownload from 'js-file-download';
import { useModel } from 'umi';

const ToolButtons = () => {
  const {
    record,
    nhanSuPreview,
    nhanSuDraft,
    nhanSuDraftList,
    form,
    editing,
    setEditing,
    putNhanSuModel,
    cloneNhanSuModel,
    lockNhanSuModel,
    delNhanSuModel,
  } = useModel('hosocanbo');

  const isLocked = nhanSuDraftList?.filter(
    (item) => item.trang_thai_draft === 'cho_xu_ly' && item.trang_thai_khoa,
  ).length;

  const draftEditing = nhanSuDraftList?.filter(
    (item) =>
      item.trang_thai_draft === 'cho_xu_ly' || item.trang_thai_draft === 'yeu_cau_chinh_sua',
  )?.[0];

  const draftEditable = nhanSuDraftList?.filter(
    (item) => item.trang_thai_draft === 'dang_ap_dung',
  )?.[0];

  const isEditalbe =
    nhanSuDraft &&
    ((!draftEditing && draftEditable?.id === nhanSuDraft.id) ||
      draftEditing?.id === nhanSuDraft.id);

  const isRemoveable =
    nhanSuDraft?.trang_thai_draft === 'cho_xu_ly' ||
    nhanSuDraft?.trang_thai_draft === 'yeu_cau_chinh_sua';

  const isContinuosEdit =
    nhanSuDraft?.trang_thai_draft === 'cho_xu_ly' && !nhanSuDraft?.trang_thai_khoa;

  const handleSave = async () => {
    form
      .validateFields()
      .then((values) => {
        if (!('dac_diem_lich_su_ban_than_1' in values)) {
          values.dac_diem_lich_su_ban_than_1 = record?.dac_diem_lich_su_ban_than_1;
          values.dac_diem_lich_su_ban_than_2 = record?.dac_diem_lich_su_ban_than_2;
          values.dac_diem_lich_su_ban_than_3 = record?.dac_diem_lich_su_ban_than_3;
        }
        const { anh, ...val } = values;
        Promise.all([
          putNhanSuModel({
            ...val,
            nhan_su_id: record?.nhan_su_id?.[0],
            id: record?.id,
            trang_thai_draft: 'cho_xu_ly',
            trang_thai_khoa: false,
          }),
          putAnhHoSo(record?.id ?? 0, anh),
        ]).then(() => setEditing(false));
      })
      .catch(() => {
        message.error('Có trường thông tin chưa chính xác. Vui lòng kiểm tra lại!');
      });
  };

  const handleEdit = async () => {
    if (nhanSuDraft?.trang_thai_draft === 'dang_ap_dung') {
      // Clone draft
      await cloneNhanSuModel(nhanSuDraft?.id ?? 0);
    }
    setEditing(true);
  };

  const handleLock = async () => {
    if (!editing)
      Modal.confirm({
        title: 'Xác nhận khóa thông tin để gửi phê duyệt?',
        content: 'Lưu ý: Trong quá trình đợi phê duyệt, anh/chị không thể thực hiện chỉnh sửa.',
        onOk: () => lockNhanSuModel(nhanSuDraft?.id ?? 0),
      });
  };

  const handleDelete = async () => {
    Modal.confirm({
      title: 'Xác nhận hủy bản chỉnh sửa này?',
      content: 'Lưu ý: Các thông tin chỉnh sửa sẽ bị xóa.',
      onOk: () => delNhanSuModel(nhanSuDraft?.id ?? 0),
      cancelText: 'Không',
      okText: 'Hủy bỏ',
    });
  };

  const handleDownload = async () => {
    if (record?.id)
      await getFileHoSo(record.id).then((response) => {
        fileDownload(response.data, 'Sơ yếu lý lịch.docx');
      });
  };

  return (
    <Row gutter={[12, 12]} justify="space-between">
      {isLocked ? (
        <Col span={24}>
          <div className="locked-title">Đã khóa - Chờ phê duyệt</div>
        </Col>
      ) : isEditalbe ? (
        <>
          {editing ? (
            <Popconfirm title="Xác nhận lưu thông tin?" onConfirm={handleSave}>
              <Button icon={<SaveOutlined />} type="primary">
                Lưu lại
              </Button>
            </Popconfirm>
          ) : (
            <div>
              <Button
                title="Chỉnh sửa thông tin"
                type="primary"
                icon={<EditOutlined />}
                onClick={handleEdit}
              >
                {isContinuosEdit ? 'Tiếp tục chỉnh sửa' : 'Chỉnh sửa hồ sơ'}
              </Button>
              {!isContinuosEdit && (
                <Button
                  icon={<FileWordOutlined />}
                  onClick={handleDownload}
                  style={{ marginLeft: 8 }}
                >
                  Tải hồ sơ
                </Button>
              )}
            </div>
          )}
          <div style={{ display: 'flex', gap: 8 }}>
            {isContinuosEdit && (
              <Tooltip
                title={
                  editing ? 'Hãy lưu thông tin trước khi khóa' : 'Khóa thông tin để gửi phê duyệt'
                }
              >
                <Button
                  type="primary"
                  icon={<LockOutlined />}
                  disabled={editing}
                  onClick={handleLock}
                >
                  Khóa
                </Button>
              </Tooltip>
            )}
            {isRemoveable && (
              <Button danger onClick={handleDelete} type="link">
                Hủy bản chỉnh sửa
              </Button>
            )}
          </div>

          {nhanSuDraft.trang_thai_draft === 'yeu_cau_chinh_sua' && (
            <Col span={24}>
              <p>
                <b>Nội dung yêu cầu chỉnh sửa: </b>
                <br />
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      (record?.noi_dung_yeu_cau_chinh_sua || '')?.replace('\n', '<br />') ?? '',
                  }}
                />
              </p>
            </Col>
          )}
          {nhanSuDraft.trang_thai_draft === 'dang_ap_dung' &&
            nhanSuPreview?.yeu_cau_cap_nhat_ho_so && (
              <Col span={24}>
                <p>
                  <b>Yêu cầu cập nhật thông tin: </b>
                  <br />
                  <div
                    dangerouslySetInnerHTML={{
                      __html:
                        (nhanSuPreview?.noi_dung_yeu_cau_cap_nhat || '')?.replace('\n', '<br />') ??
                        '',
                    }}
                  />
                </p>
              </Col>
            )}
        </>
      ) : nhanSuDraft?.trang_thai_draft === 'dang_ap_dung' ? (
        <Button icon={<FileWordOutlined />} onClick={handleDownload}>
          Tải hồ sơ
        </Button>
      ) : (
        <></>
      )}
    </Row>
  );
};

export default ToolButtons;
