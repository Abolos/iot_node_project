const DataModel = require("../../models/data");
const pagination = require("../../../libs/pagination");
exports.getFindAll = async (req, res) => {
  try {
    const query = {};
    if (req.query.templeteName_id) {
      query.templeteName_id = req.query.templeteName_id;
    }
    const limit = Number(req.query.limit) || 8;
    const page = Number(req.query.page) || 1;
    const skip = page * limit - limit;
    const datas = await DataModel.find(query)
      .populate("templeteName_id")
      .sort({ _id: -1 })
      .skip(skip)
      .limit(limit);
    return res.status(200).json({
      status: "success",
      message: "Get datas successfully!",
      datas: datas,
      pages: await pagination(page, limit, DataModel, query),
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.getFindOne = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await DataModel.findById(id).populate("templeteName_id");
    return res.status(200).json({
      status: "success",
      message: "Get data successfully!",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.create = async (req, res) => {
  try {
    const { body } = req;
    const data = {
      templeteName_id: body.templeteName_id,
      tempreature: body.tempreature,
      humidity: body.humidity,
      soilMoisture: body.soilMoisture,
    };

    await DataModel(data).save();
    return res.status(200).json({
      status: "success",
      message: "created data successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    await DataModel.deleteOne({ _id: id });
    return res.status(200).json({
      status: "success",
      message: "Removed data successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;
    const data = {
      templeteName_id: body.templeteName_id,
      tempreature: body.tempreature,
      humidity: body.humidity,
      soilMoisture: body.soilMoisture,
    };
    await DataModel.updateOne({ _id: id }, { $set: data });
    return res.status(200).json({
      status: "success",
      message: "Updated data successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.getReport = async (req, res) => {
  try {
    // Populate đầy đủ thông tin từ template
    const datas = await DataModel.find().populate({
      path: "templeteName_id",
      select: "templeteName treeName production",
    });
    const reportMap = new Map();

    datas.forEach((data) => {
      if (!data.templeteName_id) return;

      const templateId = data.templeteName_id._id.toString();

      if (!reportMap.has(templateId)) {
        reportMap.set(templateId, {
          templateInfo: data.templeteName_id, // Lưu toàn bộ thông tin template
          temperatures: [],
          humidities: [],
          soilMoistures: [],
          dataCount: 0,
        });
      }

      const reportItem = reportMap.get(templateId);

      // Chuyển đổi từ string sang number trước khi lưu
      if (data.tempreature !== undefined && data.tempreature !== null) {
        const temp = parseFloat(data.tempreature);
        if (!isNaN(temp)) {
          reportItem.temperatures.push(temp);
        }
      }
      if (data.humidity !== undefined && data.humidity !== null) {
        const humidity = parseFloat(data.humidity);
        if (!isNaN(humidity)) {
          reportItem.humidities.push(humidity);
        }
      }
      if (data.soilMoisture !== undefined && data.soilMoisture !== null) {
        const soilMoisture = parseFloat(data.soilMoisture);
        if (!isNaN(soilMoisture)) {
          reportItem.soilMoistures.push(soilMoisture);
        }
      }

      reportItem.dataCount++;
    });

    const report = Array.from(reportMap.values()).map((item) => {
      const calculateAverage = (arr) => {
        if (arr.length === 0) return 0;
        const sum = arr.reduce((a, b) => a + b, 0);
        return Math.round((sum / arr.length) * 100) / 100;
      };

      const avgTemp = calculateAverage(item.temperatures);
      const avgHumidity = calculateAverage(item.humidities);
      const avgSoilMoisture = calculateAverage(item.soilMoistures);

      return {
        // Hiển thị toàn bộ thông tin template
        template: item.templateInfo,
        // Thống kê
        statistics: {
          averageTempreature: avgTemp > 0 ? avgTemp : 0,
          averageHumidity: avgHumidity > 0 ? avgHumidity : 0,
          averageSoilMoisture: avgSoilMoisture > 0 ? avgSoilMoisture : 0,
          totalData: item.dataCount,
          minTempreature:
            item.temperatures.length > 0 ? Math.min(...item.temperatures) : 0,
          maxTempreature:
            item.temperatures.length > 0 ? Math.max(...item.temperatures) : 0,
          minHumidity:
            item.humidities.length > 0 ? Math.min(...item.humidities) : 0,
          maxHumidity:
            item.humidities.length > 0 ? Math.max(...item.humidities) : 0,
          minSoilMoisture:
            item.soilMoistures.length > 0 ? Math.min(...item.soilMoistures) : 0,
          maxSoilMoisture:
            item.soilMoistures.length > 0 ? Math.max(...item.soilMoistures) : 0,
        },
      };
    });

    return res.status(200).json({
      status: "success",
      message: "Get report successfully!",
      report: report,
    });
  } catch (error) {
    console.error("Report error:", error);
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
