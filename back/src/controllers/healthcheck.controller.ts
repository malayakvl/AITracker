class HealthCheckController {
  public async check() {
    return { status: 'SUCCESS' };
  }
}

export default new HealthCheckController();
