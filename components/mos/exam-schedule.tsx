"use client";

import { DatePicker, Select, Table } from "antd";
import { useState } from "react";
import { MapLink } from "@/components/ui/bits";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { filterSessions, getExamSessions, getExamSites, getRegions, getSite, regionName } from "@/lib/catalog";
import { formatDate, nw, toVnIsoDate } from "@/lib/format";
import type { ExamSession, RegionId } from "@/lib/types";
import { useMinute } from "@/lib/use-now";

/** SCH-01 đến SCH-03. */
const PAGE_SIZE = 8;

export function ExamSchedule() {
  const now = useMinute();
  const [region, setRegion] = useState<RegionId>("ha-noi");
  const [siteId, setSiteId] = useState<string>();
  const [range, setRange] = useState<{ from?: string; to?: string }>({});
  const [page, setPage] = useState(1);
  const sessions = now ? filterSessions(getExamSessions(toVnIsoDate(now)), { region, siteId, ...range }) : [];

  return (
    <div>
      <div className="mb-5 grid gap-4 rounded-[1.250rem] border border-line bg-white p-4 shadow-soft sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1.600fr_1.300fr]">
        <label className="grid gap-1.5 text-[0.9375rem] font-medium">Khu vực thi
          <Select value={region} onChange={(value) => { setRegion(value); setSiteId(undefined); setPage(1); }} options={getRegions().map((item) => ({ value: item.id, label: item.name }))} />
        </label>
        <label className="grid min-w-0 gap-1.5 text-[0.9375rem] font-medium">Địa điểm thi
          <Select value={siteId} onChange={(value) => { setSiteId(value); setPage(1); }} allowClear placeholder="Tất cả địa điểm" options={getExamSites(region).map((site) => ({ value: site.id, label: site.name }))} />
        </label>
        <label className="grid gap-1.5 text-[0.9375rem] font-medium sm:col-span-2 lg:col-span-1">Từ ngày - đến ngày
          <DatePicker.RangePicker format="DD/MM/YYYY" placeholder={["dd/mm/yyyy", "dd/mm/yyyy"]} allowEmpty={[true, true]} onChange={(dates) => { setPage(1); setRange({ from: dates?.[0]?.format("YYYY-MM-DD"), to: dates?.[1]?.format("YYYY-MM-DD") }); }} />
        </label>
      </div>
      <ul className="mb-4 grid gap-3 md:hidden">
        {sessions.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((item) => (
          <li key={item.id} className="rounded-2xl border border-line bg-white p-4">
            <p className="flex items-center justify-between gap-3 font-bold"><span className="text-lg">{formatDate(item.date)}</span><span className="whitespace-nowrap text-bright">{item.startTime} - {item.endTime}</span></p>
            <p className="mt-2 text-sm text-muted">{regionName(item.region)}</p>
            <p className="text-[0.9375rem]">{nw(getSite(item.siteId).name)}</p>
            <div className="mt-1"><MapLink url={getSite(item.siteId).mapUrl} /></div>
          </li>
        ))}
      </ul>
      <Table<ExamSession>
        className={`exam-table ${sessions.length ? "exam-table-wide" : ""}`}
        rowKey="id"
        loading={!now}
        dataSource={sessions}
        scroll={{ x: "max-content" }}
        pagination={{ current: page, onChange: setPage, pageSize: PAGE_SIZE, showSizeChanger: false, placement: ["bottomCenter"], hideOnSinglePage: true }}
        locale={{ emptyText: <p className="py-8 text-base text-muted">Không có lịch thi trong khoảng đã&nbsp;chọn.</p> }}
        columns={[
          { title: "STT", key: "index", width: "5rem", render: (_, item) => sessions.indexOf(item) + 1 },
          { title: "Ngày thi", dataIndex: "date", render: (date: string) => <span className="whitespace-nowrap font-semibold">{formatDate(date)}</span> },
          { title: "Giờ thi", key: "time", render: (_, item) => <span className="whitespace-nowrap">{item.startTime} - {item.endTime}</span> },
          { title: "Khu vực thi", dataIndex: "region", render: (id: RegionId) => <span className="whitespace-nowrap">{regionName(id)}</span> },
          { title: "Địa điểm thi", dataIndex: "siteId", render: (id: string) => <span className="whitespace-nowrap">{getSite(id).name}</span> },
          { title: "Bản đồ", key: "map", render: (_, item) => <MapLink url={getSite(item.siteId).mapUrl} /> },
        ]}
      />
      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <ButtonLink href="/dang-ky-thi" className="min-h-14 px-10">Đăng ký thi ngay <Icon name="arrow" /></ButtonLink>
        <p className="text-sm text-muted">Lịch thi mẫu dùng cho bản&nbsp;demo.</p>
      </div>
    </div>
  );
}
